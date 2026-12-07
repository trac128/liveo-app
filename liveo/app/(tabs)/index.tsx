import React, { useMemo } from 'react';
import { Alert, FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { config } from '@/config';
import { categories, getProduct, getProfile, livestreams, products, profiles, recentlyViewedIds } from '@/data/sample';
import { formatCount, formatINR, formatStartsIn } from '@/lib/format';
import { useAppState } from '@/state/AppState';
import { useTheme } from '@/theme/ThemeProvider';
import { Avatar } from '@/components/Avatar';
import { LiveCard } from '@/components/LiveCard';
import { LiveBadge } from '@/components/LiveBadge';
import { ProductCard } from '@/components/ProductCard';
import { Chip, EmptyState, SectionHeader } from '@/components/ui';

function IconButton({ name, badge, label, onPress }: { name: React.ComponentProps<typeof Ionicons>['name']; badge?: number; label: string; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} hitSlop={6} style={[styles.iconBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Ionicons name={name} size={20} color={colors.text} />
      {!!badge && (
        <View style={[styles.badge, { backgroundColor: colors.live }]}>
          <Text style={styles.badgeText}>{badge > 9 ? '9+' : badge}</Text>
        </View>
      )}
    </Pressable>
  );
}

export default function Home() {
  const { colors } = useTheme();
  const router = useRouter();
  const { cartItemCount, cartTotal, following, toggleFollow, reminders, toggleReminder } = useAppState();

  const live = useMemo(() => livestreams.filter((l) => l.status === 'live').sort((a, b) => b.viewers - a.viewers), []);
  const upcoming = useMemo(() => livestreams.filter((l) => l.status === 'upcoming').sort((a, b) => (a.startsInMin ?? 0) - (b.startsInMin ?? 0)), []);
  const creators = profiles.filter((p) => p.kind === 'creator');
  const brands = profiles.filter((p) => p.kind !== 'creator');
  const trending = [...products].sort((a, b) => b.ratingCount - a.ratingCount).slice(0, 6);
  const recent = recentlyViewedIds.map(getProduct).filter((p): p is NonNullable<typeof p> => !!p);
  const recommended = [...live].reverse().slice(0, 3);

  const openProductHost = (productId: string) => {
    const s = livestreams.find((l) => l.productIds.includes(productId) && l.status === 'live');
    if (s) router.push({ pathname: '/live/[id]', params: { id: s.id } });
  };

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.bg }]} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <LinearGradient colors={[colors.primary, colors.accent]} style={styles.logoMark}>
              <Ionicons name="play" size={14} color="#fff" />
            </LinearGradient>
            <Text style={[styles.logo, { color: colors.text }]}>{config.appName}</Text>
          </View>
          <View style={styles.headerActions}>
            <IconButton name="notifications-outline" label="Notifications" badge={2} onPress={() => Alert.alert('Notifications', 'Live-session notifications arrive with push setup in Phase 5.')} />
            <IconButton name="cart-outline" label={`Cart, ${cartItemCount} items`} badge={cartItemCount} onPress={() => Alert.alert('Cart', `${cartItemCount} item(s), subtotal ${formatINR(cartTotal)}.\nCart and checkout screens are built in Phase 6.`)} />
          </View>
        </View>

        <Pressable onPress={() => router.push('/explore')} accessibilityRole="search" accessibilityLabel="Search" style={[styles.search, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <Text style={{ color: colors.textMuted, fontSize: 14 }}>Search lives, creators, products</Text>
        </Pressable>

        {/* Categories */}
        <FlatList
          horizontal
          data={categories}
          keyExtractor={(c) => c.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item }) => <Chip label={item.label} icon={item.icon as never} onPress={() => router.push({ pathname: '/explore', params: { category: item.id } })} />}
          style={{ marginBottom: 22 }}
        />

        {/* Live now */}
        <SectionHeader title="Live now" subtitle={`${live.length} streams you can shop right now`} />
        {live.length === 0 ? (
          <EmptyState icon="radio-outline" title="Nobody is live right now" message="Check the upcoming schedule below and set a reminder." />
        ) : (
          <FlatList
            horizontal
            data={live}
            keyExtractor={(l) => l.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.hList}
            ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
            renderItem={({ item }) => <LiveCard stream={item} />}
            style={{ marginBottom: 28 }}
          />
        )}

        {/* Featured creators */}
        <SectionHeader title="Featured creators" />
        <FlatList
          horizontal
          data={creators}
          keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
          style={{ marginBottom: 28 }}
          renderItem={({ item }) => {
            const isLive = live.some((l) => l.hostId === item.id);
            const f = following.has(item.id);
            return (
              <View style={{ alignItems: 'center', width: 92, gap: 4 }}>
                <Avatar profile={item} size={64} ring={isLive} />
                <Text style={[styles.cName, { color: colors.text }]} numberOfLines={1}>{item.name}</Text>
                <Text style={{ color: colors.textMuted, fontSize: 11 }}>{formatCount(item.followers)} followers</Text>
                <Pressable onPress={() => toggleFollow(item.id)} accessibilityRole="button" style={[styles.followBtn, { borderColor: colors.primary, backgroundColor: f ? 'transparent' : colors.primary }]}>
                  <Text style={{ color: f ? colors.primary : colors.onPrimary, fontSize: 12, fontWeight: '700' }}>{f ? 'Following' : 'Follow'}</Text>
                </Pressable>
              </View>
            );
          }}
        />

        {/* Upcoming */}
        <SectionHeader title="Coming up" subtitle="Set a reminder so you don't miss the drop" />
        <View style={{ paddingHorizontal: 16, gap: 10, marginBottom: 28 }}>
          {upcoming.map((s) => {
            const host = getProfile(s.hostId);
            if (!host) return null;
            const set = reminders.has(s.id);
            return (
              <View key={s.id} style={[styles.upRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <LinearGradient colors={[s.tint[0], s.tint[1]]} style={styles.upThumb}>
                  <Text style={{ fontSize: 26 }}>{getProduct(s.featuredProductId)?.glyph}</Text>
                </LinearGradient>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={{ color: colors.primary, fontSize: 12, fontWeight: '800' }}>{formatStartsIn(s.startsInMin ?? 0)}</Text>
                  <Text style={{ color: colors.text, fontWeight: '700', fontSize: 14 }} numberOfLines={2}>{s.title}</Text>
                  <Text style={{ color: colors.textMuted, fontSize: 12 }} numberOfLines={1}>{host.name}</Text>
                </View>
                <Pressable onPress={() => toggleReminder(s.id)} accessibilityRole="button" accessibilityLabel={set ? 'Remove reminder' : 'Remind me'} style={[styles.remind, { backgroundColor: set ? colors.surfaceAlt : colors.primary }]}>
                  <Ionicons name={set ? 'notifications' : 'notifications-outline'} size={14} color={set ? colors.primary : colors.onPrimary} />
                  <Text style={{ color: set ? colors.primary : colors.onPrimary, fontSize: 12, fontWeight: '700' }}>{set ? 'Set' : 'Remind'}</Text>
                </Pressable>
              </View>
            );
          })}
        </View>

        {/* Trending products */}
        <SectionHeader title="Trending products" />
        <View style={styles.grid}>
          {trending.map((p) => (
            <ProductCard key={p.id} product={p} width="48%" onPress={() => openProductHost(p.id)} />
          ))}
        </View>

        {/* Brands */}
        <SectionHeader title="Featured brands" />
        <FlatList
          horizontal
          data={brands}
          keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
          style={{ marginBottom: 28 }}
          renderItem={({ item }) => (
            <View style={[styles.brand, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Avatar profile={item} size={44} />
              <Text style={{ color: colors.text, fontWeight: '700', fontSize: 13 }} numberOfLines={1}>{item.name}</Text>
              <Text style={{ color: colors.textMuted, fontSize: 11 }} numberOfLines={2}>{item.bio}</Text>
            </View>
          )}
        />

        {/* Recommended */}
        <SectionHeader title="Recommended for you" />
        <View style={{ paddingHorizontal: 16, gap: 10, marginBottom: 28 }}>
          {recommended.map((s) => {
            const host = getProfile(s.hostId);
            return (
              <Pressable key={s.id} onPress={() => router.push({ pathname: '/live/[id]', params: { id: s.id } })} accessibilityRole="button" style={[styles.recRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <LinearGradient colors={[s.tint[0], s.tint[1]]} style={styles.recThumb}>
                  <Text style={{ fontSize: 30 }}>{getProduct(s.featuredProductId)?.glyph}</Text>
                </LinearGradient>
                <View style={{ flex: 1, gap: 6 }}>
                  <Text style={{ color: colors.text, fontWeight: '700', fontSize: 14 }} numberOfLines={2}>{s.title}</Text>
                  <Text style={{ color: colors.textMuted, fontSize: 12 }}>{host?.name}</Text>
                  <View style={{ alignSelf: 'flex-start' }}><LiveBadge viewers={s.viewers} /></View>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
              </Pressable>
            );
          })}
        </View>

        {/* Recently viewed */}
        <SectionHeader title="Recently viewed" />
        <FlatList
          horizontal
          data={recent}
          keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
          renderItem={({ item }) => <ProductCard product={item} width={150} onPress={() => openProductHost(item.id)} />}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12 },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoMark: { width: 28, height: 28, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  logo: { fontSize: 24, fontWeight: '900', letterSpacing: -0.8 },
  headerActions: { flexDirection: 'row', gap: 10 },
  iconBtn: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: -3, right: -3, minWidth: 17, height: 17, borderRadius: 9, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  search: { flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: 16, paddingHorizontal: 14, height: 46, borderRadius: 14, borderWidth: 1, marginBottom: 14 },
  hList: { paddingHorizontal: 16 },
  cName: { fontSize: 13, fontWeight: '700' },
  followBtn: { marginTop: 2, paddingHorizontal: 14, paddingVertical: 5, borderRadius: 99, borderWidth: 1.5 },
  upRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10, borderRadius: 16, borderWidth: StyleSheet.hairlineWidth },
  upThumb: { width: 62, height: 62, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  remind: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 99 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 16, rowGap: 12, marginBottom: 28 },
  brand: { width: 150, padding: 12, borderRadius: 16, borderWidth: StyleSheet.hairlineWidth, gap: 6 },
  recRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10, borderRadius: 16, borderWidth: StyleSheet.hairlineWidth },
  recThumb: { width: 76, height: 76, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});
