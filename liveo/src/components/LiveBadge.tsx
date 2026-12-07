import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatCount } from '@/lib/format';
import { useTheme } from '@/theme/ThemeProvider';

export function LiveBadge({ viewers }: { viewers?: number }) {
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      <View style={[styles.live, { backgroundColor: colors.live }]}>
        <View style={styles.dot} />
        <Text style={styles.liveText}>LIVE</Text>
      </View>
      {viewers !== undefined && (
        <View style={styles.viewers}>
          <Ionicons name="eye-outline" size={12} color="#fff" />
          <Text style={styles.viewersText}>{formatCount(viewers)}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  live: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#fff' },
  liveText: { color: '#fff', fontSize: 11, fontWeight: '800', letterSpacing: 0.6 },
  viewers: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 6, backgroundColor: 'rgba(0,0,0,0.45)' },
  viewersText: { color: '#fff', fontSize: 11, fontWeight: '700' },
});
