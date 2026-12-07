import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { categories, livestreams, products, profiles } from '@/data/sample';
import type { CategoryId } from '@/types';
import { useTheme } from '@/theme/ThemeProvider';
import { Chip, EmptyState, SectionHeader } from '@/components/ui';
import { ProductCard } from '@/components/ProductCard';
import { Avatar } from '@/components/Avatar';

export default function Explore() {
  const { colors } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams<{ category?: string }>();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryId | null>(null);

  useEffect(() => {
    const match = categories.find((c) => c.id === params.category);
    setCategory(match ? match.id : null);
  }, [params.category]);

  const q = query.trim().toLowerCase();
  const matchedProducts = useMemo(
    () => products.filter((p) => (!category || p.category === category) && (!q || p.name.toLowerCase().includes(q))),
    [q, category],
  );
  const matchedPeople = useMemo(
    () => (category ? [] : profiles.filter((p) => !q || p.name.toLowerCase().includes(q) || p.handle.toLowerCase().includes(q))),
    [q, category],
  );
  const matchedLives = useMemo(
    () => (category ? [] : livestreams.filter((l) => l.status === 'live' && (!q || l.title.toLowerCase().includes(q)))),
    [q, category],
  );
  const nothing = matchedProducts.length + matchedPeople.length + matchedLives.length === 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <View style={[styles.search, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search lives, creators, products"
          placeholderTextColor={colors.textMuted}
          style={{ flex: 1, color: colors.text, fontSize: 15 }}
          returnKeyType="search"
          autoCorrect={false}
          accessibilityLabel="Search"
        />
        {query.length > 0 && (
          <Pressable onPress={() => setQuery('')} hitSlop={8} accessibilityLabel="Clear search">
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </Pressable>
        )}
      </View>

      <FlatList
        horizontal
        data={categories}
        keyExtractor={(c) => c.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
        style={{ flexGrow: 0, marginBottom: 14 }}
        renderItem={({ item }) => (
          <Chip label={item.label} icon={item.icon as never} selected={category === item.id} onPress={() => setCategory(category === item.id ? null : item.id)} />
        )}
      />

      <FlatList
        data={matchedProducts}
        keyExtractor={(p) => p.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingBottom: 24, rowGap: 12 }}
        ListHeaderComponent={
          <View>
            {matchedLives.length > 0 && (
              <View style={{ marginBottom: 20 }}>
                <SectionHeader title="Live now" />
                {matchedLives.map((l) => (
                  <Pressable key={l.id} onPress={() => router.push({ pathname: '/live/[id]', params: { id: l.id } })} style={styles.row} accessibilityRole="button">
                    <Ionicons name="radio" size={18} color={colors.live} />
                    <Text style={{ color: colors.text, fontWeight: '600', flex: 1 }} numberOfLines={1}>{l.title}</Text>
                  </Pressable>
                ))}
              </View>
            )}
            {matchedPeople.length > 0 && (
              <View style={{ marginBottom: 20 }}>
                <SectionHeader title="Creators & brands" />
                {matchedPeople.map((p) => (
                  <View key={p.id} style={styles.row}>
                    <Avatar profile={p} size={36} />
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: colors.text, fontWeight: '700' }}>{p.name}</Text>
                      <Text style={{ color: colors.textMuted, fontSize: 12 }}>@{p.handle} · {p.kind}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}
            {matchedProducts.length > 0 && <SectionHeader title="Products" subtitle={`${matchedProducts.length} found`} />}
          </View>
        }
        ListEmptyComponent={nothing ? <EmptyState icon="search-outline" title="No matches" message="Try a different word or clear the category filter." /> : null}
        renderItem={({ item }) => (
          <View style={{ width: '48%' }}>
            <ProductCard product={item} width="100%" />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  search: { flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: 16, marginTop: 8, marginBottom: 12, paddingHorizontal: 14, height: 46, borderRadius: 14, borderWidth: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 8 },
});
