import React from 'react';
import { Pressable, StyleSheet, Text, View, type DimensionValue } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import type { Product } from '@/types';
import { discountPercent, effectivePrice } from '@/lib/pricing';
import { formatINR } from '@/lib/format';
import { getProfile } from '@/data/sample';
import { useAppState } from '@/state/AppState';
import { useTheme } from '@/theme/ThemeProvider';

interface Props {
  product: Product;
  width?: DimensionValue;
  onPress?: () => void;
}

export function ProductCard({ product, width, onPress }: Props) {
  const { colors } = useTheme();
  const { wishlist, toggleWishlist } = useAppState();
  const seller = getProfile(product.sellerId);
  const saved = wishlist.has(product.id);
  const off = discountPercent(product);
  const soldOut = product.stock <= 0;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, ${formatINR(effectivePrice(product))}${soldOut ? ', sold out' : ''}`}
      style={[styles.card, { width, backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <LinearGradient colors={[product.tint[0], product.tint[1]]} style={styles.image}>
        <Text style={styles.glyph}>{product.glyph}</Text>
        {off > 0 && (
          <View style={[styles.off, { backgroundColor: colors.accent }]}>
            <Text style={styles.offText}>{off}% OFF</Text>
          </View>
        )}
        <Pressable
          onPress={() => toggleWishlist(product.id)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          style={styles.heart}
        >
          <Ionicons name={saved ? 'heart' : 'heart-outline'} size={18} color={saved ? colors.live : '#fff'} />
        </Pressable>
        {soldOut && (
          <View style={styles.soldOut}>
            <Text style={styles.soldOutText}>SOLD OUT</Text>
          </View>
        )}
      </LinearGradient>
      <View style={styles.body}>
        <Text style={[styles.seller, { color: colors.textMuted }]} numberOfLines={1}>{seller?.name}</Text>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>{product.name}</Text>
        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: colors.text }]}>{formatINR(effectivePrice(product))}</Text>
          {off > 0 && <Text style={[styles.mrp, { color: colors.textMuted }]}>{formatINR(product.price)}</Text>}
        </View>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color={colors.accent} />
          <Text style={[styles.rating, { color: colors.textMuted }]}>{product.rating.toFixed(1)} ({product.ratingCount})</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16, borderWidth: StyleSheet.hairlineWidth, overflow: 'hidden' },
  image: { height: 140, alignItems: 'center', justifyContent: 'center' },
  glyph: { fontSize: 54 },
  off: { position: 'absolute', left: 8, top: 8, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 6 },
  offText: { color: '#1A1523', fontSize: 10, fontWeight: '800' },
  heart: { position: 'absolute', right: 8, top: 8, width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(0,0,0,0.3)', alignItems: 'center', justifyContent: 'center' },
  soldOut: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },
  soldOutText: { color: '#fff', fontWeight: '800', letterSpacing: 1 },
  body: { padding: 10, gap: 3 },
  seller: { fontSize: 11, fontWeight: '500' },
  name: { fontSize: 13, fontWeight: '600', lineHeight: 17, minHeight: 34 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
  price: { fontSize: 15, fontWeight: '800' },
  mrp: { fontSize: 12, textDecorationLine: 'line-through' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rating: { fontSize: 11 },
});
