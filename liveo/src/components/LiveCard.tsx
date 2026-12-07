import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import type { Livestream } from '@/types';
import { getProduct, getProfile } from '@/data/sample';
import { effectivePrice } from '@/lib/pricing';
import { formatINR } from '@/lib/format';
import { useAppState } from '@/state/AppState';
import { useTheme } from '@/theme/ThemeProvider';
import { Avatar } from './Avatar';
import { LiveBadge } from './LiveBadge';

/** Prominent card for a stream that is live right now. */
export function LiveCard({ stream, width = 220 }: { stream: Livestream; width?: number }) {
  const router = useRouter();
  const { colors } = useTheme();
  const { following, toggleFollow } = useAppState();
  const host = getProfile(stream.hostId);
  const product = getProduct(stream.featuredProductId);
  if (!host) return null;
  const isFollowing = following.has(host.id);

  return (
    <Pressable
      onPress={() => router.push({ pathname: '/live/[id]', params: { id: stream.id } })}
      accessibilityRole="button"
      accessibilityLabel={`Watch ${stream.title} by ${host.name}, live now`}
      style={({ pressed }) => [{ width, opacity: pressed ? 0.92 : 1 }]}
    >
      <LinearGradient colors={[stream.tint[0], stream.tint[1]]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.card, { height: width * 1.45 }]}>
        <Text style={styles.glyph}>{product?.glyph}</Text>
        <LinearGradient colors={['rgba(0,0,0,0.45)', 'transparent']} style={styles.topShade} />
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.78)']} style={styles.bottomShade} />

        <View style={styles.top}>
          <LiveBadge viewers={stream.viewers} />
        </View>

        <View style={styles.bottom}>
          <Text style={styles.title} numberOfLines={2}>{stream.title}</Text>
          <View style={styles.hostRow}>
            <Avatar profile={host} size={30} ring />
            <Text style={styles.hostName} numberOfLines={1}>{host.name}</Text>
            <Pressable
              onPress={() => toggleFollow(host.id)}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={isFollowing ? `Unfollow ${host.name}` : `Follow ${host.name}`}
              style={[styles.follow, isFollowing ? styles.following : { backgroundColor: '#fff' }]}
            >
              <Text style={[styles.followText, { color: isFollowing ? '#fff' : colors.primary }]}>
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </Pressable>
          </View>
          {product && (
            <View style={styles.product}>
              <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
              <Text style={styles.productPrice}>{formatINR(effectivePrice(product))}</Text>
            </View>
          )}
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 20, overflow: 'hidden', justifyContent: 'space-between' },
  glyph: { position: 'absolute', alignSelf: 'center', top: '22%', fontSize: 84, opacity: 0.9 },
  topShade: { position: 'absolute', top: 0, left: 0, right: 0, height: 80 },
  bottomShade: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 190 },
  top: { padding: 10 },
  bottom: { padding: 12, gap: 8 },
  title: { color: '#fff', fontSize: 15, fontWeight: '700', lineHeight: 19 },
  hostRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  hostName: { flex: 1, color: '#fff', fontSize: 13, fontWeight: '600' },
  follow: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 99 },
  following: { backgroundColor: 'rgba(255,255,255,0.22)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)' },
  followText: { fontSize: 12, fontWeight: '700' },
  product: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, backgroundColor: 'rgba(255,255,255,0.16)', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 7 },
  productName: { flex: 1, color: '#fff', fontSize: 12, fontWeight: '500' },
  productPrice: { color: '#fff', fontSize: 13, fontWeight: '800' },
});
