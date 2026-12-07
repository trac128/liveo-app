import React, { useMemo, useRef, useState } from 'react';
import { Alert, FlatList, KeyboardAvoidingView, Platform, Pressable, Share, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { config } from '@/config';
import { getLivestream, getProduct, getProfile, sampleChat } from '@/data/sample';
import type { ChatMessage, Product } from '@/types';
import { discountPercent, effectivePrice } from '@/lib/pricing';
import { formatINR } from '@/lib/format';
import { useAppState } from '@/state/AppState';
import { Avatar } from '@/components/Avatar';
import { LiveBadge } from '@/components/LiveBadge';

/**
 * Live room - PREVIEW MODE. The "video" is a generated gradient; no camera/stream is connected (Phase 5).
 * Chat messages typed here are local to this screen. Cart additions are real (in-memory) state.
 */
export default function LiveRoom() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const stream = getLivestream(String(id));
  const { following, toggleFollow, addToCart, cartItemCount } = useAppState();
  const [pinnedId, setPinnedId] = useState(stream?.featuredProductId ?? '');
  const [messages, setMessages] = useState<ChatMessage[]>(sampleChat);
  const [draft, setDraft] = useState('');
  const nextId = useRef(100);

  const host = stream ? getProfile(stream.hostId) : undefined;
  const lineup = useMemo(() => (stream ? stream.productIds.map(getProduct).filter((p): p is Product => !!p) : []), [stream]);
  const pinned = lineup.find((p) => p.id === pinnedId) ?? lineup[0];

  if (!stream || !host || !pinned) {
    return (
      <SafeAreaView style={styles.missing}>
        <Text style={{ color: '#fff', fontSize: 16 }}>This stream is no longer available.</Text>
        <Pressable onPress={() => router.back()} style={styles.missingBtn}><Text style={{ fontWeight: '700' }}>Go back</Text></Pressable>
      </SafeAreaView>
    );
  }

  const isFollowing = following.has(host.id);
  const off = discountPercent(pinned);
  const soldOut = pinned.stock <= 0;

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [...m, { id: `m${nextId.current++}`, user: 'you', text: text.slice(0, 200) }]);
    setDraft('');
  };

  const add = () => {
    if (!addToCart(pinned.id)) {
      Alert.alert('Unavailable', soldOut ? 'This item is sold out.' : 'You already have all available stock in your cart.');
    }
  };

  const share = () => Share.share({ message: `Watch "${stream.title}" live on ${config.appName}` }).catch(() => undefined);

  return (
    <View style={styles.root}>
      <LinearGradient colors={[stream.tint[0], stream.tint[1]]} style={StyleSheet.absoluteFill} />
      <LinearGradient colors={['rgba(0,0,0,0.55)', 'transparent', 'rgba(0,0,0,0.85)']} style={StyleSheet.absoluteFill} />
      <Text style={styles.glyph}>{pinned.glyph}</Text>

      <SafeAreaView style={{ flex: 1 }}>
        {/* Top bar */}
        <View style={styles.top}>
          <Avatar profile={host} size={38} ring />
          <View style={{ flex: 1 }}>
            <Text style={styles.hostName} numberOfLines={1}>{host.name}</Text>
            <LiveBadge viewers={stream.viewers} />
          </View>
          <Pressable onPress={() => toggleFollow(host.id)} accessibilityRole="button" style={[styles.follow, isFollowing && styles.following]}>
            <Text style={{ color: isFollowing ? '#fff' : '#1A1523', fontWeight: '800', fontSize: 12 }}>{isFollowing ? 'Following' : 'Follow'}</Text>
          </Pressable>
          <Pressable onPress={share} accessibilityRole="button" accessibilityLabel="Share" style={styles.round}><Ionicons name="share-social-outline" size={18} color="#fff" /></Pressable>
          <Pressable onPress={() => Alert.alert('Report', 'Reporting and moderation are connected in Phase 5/7.')} accessibilityRole="button" accessibilityLabel="Report" style={styles.round}><Ionicons name="flag-outline" size={18} color="#fff" /></Pressable>
          <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Leave stream" style={styles.round}><Ionicons name="close" size={20} color="#fff" /></Pressable>
        </View>

        <View style={styles.demo}>
          <Ionicons name="information-circle" size={14} color="#fff" />
          <Text style={styles.demoText}>PREVIEW MODE - no live video provider connected. Video and chat here are simulated.</Text>
        </View>

        <View style={{ flex: 1 }} />

        {/* Chat */}
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <FlatList
            data={messages.slice(-6)}
            keyExtractor={(m) => m.id}
            style={styles.chat}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <Text style={styles.msg}><Text style={{ fontWeight: '800' }}>{item.user}  </Text>{item.text}</Text>
            )}
          />

          {/* Product switcher */}
          {lineup.length > 1 && (
            <FlatList
              horizontal
              data={lineup}
              keyExtractor={(p) => p.id}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 12, gap: 8, paddingBottom: 8 }}
              renderItem={({ item }) => (
                <Pressable onPress={() => setPinnedId(item.id)} accessibilityRole="button" accessibilityState={{ selected: item.id === pinned.id }}
                  style={[styles.thumb, item.id === pinned.id && { borderColor: '#fff' }]}>
                  <Text style={{ fontSize: 22 }}>{item.glyph}</Text>
                </Pressable>
              )}
            />
          )}

          {/* Pinned product */}
          <View style={styles.pinned}>
            <View style={styles.pinnedTop}>
              <LinearGradient colors={[pinned.tint[0], pinned.tint[1]]} style={styles.pinnedImg}><Text style={{ fontSize: 28 }}>{pinned.glyph}</Text></LinearGradient>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.pinLabel}>PINNED</Text>
                <Text style={styles.pinName} numberOfLines={2}>{pinned.name}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6 }}>
                  <Text style={styles.pinPrice}>{formatINR(effectivePrice(pinned))}</Text>
                  {off > 0 && <Text style={styles.pinMrp}>{formatINR(pinned.price)}</Text>}
                  {off > 0 && <Text style={styles.pinOff}>{off}% off</Text>}
                </View>
                {pinned.stock > 0 && pinned.stock <= 10 && <Text style={styles.low}>Only {pinned.stock} left</Text>}
              </View>
            </View>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <Pressable onPress={add} disabled={soldOut} accessibilityRole="button" style={[styles.cta, styles.ctaOutline, soldOut && { opacity: 0.4 }]}>
                <Ionicons name="cart-outline" size={17} color="#fff" /><Text style={styles.ctaText}>Add to cart{cartItemCount ? ` (${cartItemCount})` : ''}</Text>
              </Pressable>
              <Pressable
                onPress={() => Alert.alert('Checkout comes in Phase 6', 'Buy now will open Razorpay checkout once payments are connected. Nothing was charged.')}
                disabled={soldOut} accessibilityRole="button" style={[styles.cta, styles.ctaSolid, soldOut && { opacity: 0.4 }]}>
                <Text style={[styles.ctaText, { color: '#1A1523' }]}>{soldOut ? 'Sold out' : 'Buy now'}</Text>
              </Pressable>
            </View>
          </View>

          {/* Composer */}
          <View style={styles.composer}>
            <TextInput value={draft} onChangeText={setDraft} onSubmitEditing={send} placeholder="Ask the host a question…" placeholderTextColor="rgba(255,255,255,0.6)" style={styles.input} maxLength={200} returnKeyType="send" accessibilityLabel="Chat message" />
            <Pressable onPress={send} disabled={!draft.trim()} accessibilityRole="button" accessibilityLabel="Send" style={[styles.send, !draft.trim() && { opacity: 0.4 }]}><Ionicons name="send" size={16} color="#1A1523" /></Pressable>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  glyph: { position: 'absolute', alignSelf: 'center', top: '24%', fontSize: 140, opacity: 0.85 },
  missing: { flex: 1, backgroundColor: '#0F0B14', alignItems: 'center', justifyContent: 'center', gap: 16 },
  missingBtn: { backgroundColor: '#fff', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 99 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingTop: 6 },
  hostName: { color: '#fff', fontWeight: '800', fontSize: 14, marginBottom: 3 },
  follow: { backgroundColor: '#fff', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 99 },
  following: { backgroundColor: 'rgba(255,255,255,0.2)' },
  round: { width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(0,0,0,0.35)', alignItems: 'center', justifyContent: 'center' },
  demo: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'center', marginTop: 10, marginHorizontal: 16, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, backgroundColor: 'rgba(0,0,0,0.5)' },
  demoText: { color: '#fff', fontSize: 11, fontWeight: '600', flexShrink: 1 },
  chat: { maxHeight: 150, paddingHorizontal: 14, marginBottom: 8 },
  msg: { color: '#fff', fontSize: 13, paddingVertical: 3, textShadowColor: 'rgba(0,0,0,0.5)', textShadowRadius: 3 },
  thumb: { width: 46, height: 46, borderRadius: 12, backgroundColor: 'rgba(0,0,0,0.4)', borderWidth: 2, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' },
  pinned: { marginHorizontal: 12, padding: 12, borderRadius: 18, backgroundColor: 'rgba(15,11,20,0.82)', gap: 12 },
  pinnedTop: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  pinnedImg: { width: 64, height: 64, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  pinLabel: { color: '#FFA94D', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  pinName: { color: '#fff', fontSize: 14, fontWeight: '700' },
  pinPrice: { color: '#fff', fontSize: 17, fontWeight: '900' },
  pinMrp: { color: 'rgba(255,255,255,0.6)', fontSize: 12, textDecorationLine: 'line-through' },
  pinOff: { color: '#3DD6A0', fontSize: 12, fontWeight: '800' },
  low: { color: '#FF6B6B', fontSize: 11, fontWeight: '700' },
  cta: { flex: 1, flexDirection: 'row', gap: 6, alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: 12 },
  ctaOutline: { borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.7)' },
  ctaSolid: { backgroundColor: '#fff' },
  ctaText: { color: '#fff', fontWeight: '800', fontSize: 14 },
  composer: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12 },
  input: { flex: 1, color: '#fff', backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: 99, paddingHorizontal: 16, paddingVertical: 10, fontSize: 14 },
  send: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
});
