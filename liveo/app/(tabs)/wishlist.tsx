import React from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { products } from '@/data/sample';
import { useAppState } from '@/state/AppState';
import { useTheme } from '@/theme/ThemeProvider';
import { EmptyState, PreviewBanner, SectionHeader } from '@/components/ui';
import { ProductCard } from '@/components/ProductCard';
import { formatINR } from '@/lib/format';

/** Customers: wishlist. Sellers/creators: sample dashboard tiles (real analytics arrive in Phases 3-4). */
export default function WishlistTab() {
  const { role } = useAppState();
  return role === 'customer' ? <Wishlist /> : <DashboardPreview />;
}

function Wishlist() {
  const { colors } = useTheme();
  const { wishlist } = useAppState();
  const items = products.filter((p) => wishlist.has(p.id));
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <FlatList
        data={items}
        keyExtractor={(p) => p.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingVertical: 12, rowGap: 12, flexGrow: 1 }}
        ListHeaderComponent={<SectionHeader title="Wishlist" subtitle={`${items.length} saved`} />}
        ListEmptyComponent={<EmptyState icon="heart-outline" title="Nothing saved yet" message="Tap the heart on any product to keep it here." />}
        renderItem={({ item }) => (
          <View style={{ width: '48%' }}>
            <ProductCard product={item} width="100%" />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

function DashboardPreview() {
  const { colors } = useTheme();
  const { role } = useAppState();
  const tiles =
    role === 'creator'
      ? [['This month', formatINR(48250)], ['Pending payout', formatINR(12400)], ['Live sessions', '9'], ['Avg viewers', '2,310']]
      : [['Today’s sales', formatINR(86400)], ['Orders to ship', '17'], ['Low stock items', '3'], ['Live conversion', '4.2%']];
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingVertical: 12, gap: 16 }}>
        <SectionHeader title={role === 'creator' ? 'Earnings' : 'Seller dashboard'} />
        <PreviewBanner>These figures are made-up sample numbers to show the layout. Real data and commission logic arrive in Phases 3 and 4.</PreviewBanner>
        <View style={styles.tiles}>
          {tiles.map(([label, value]) => (
            <View key={label} style={[styles.tile, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={{ color: colors.textMuted, fontSize: 12 }}>{label}</Text>
              <Text style={{ color: colors.text, fontSize: 22, fontWeight: '800', marginTop: 4 }}>{value}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingHorizontal: 16 },
  tile: { width: '47.5%', padding: 14, borderRadius: 16, borderWidth: StyleSheet.hairlineWidth },
});
