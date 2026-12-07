import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import type { Profile } from '@/types';
import { initials } from '@/lib/format';
import { useTheme } from '@/theme/ThemeProvider';

interface Props {
  profile: Pick<Profile, 'name' | 'tint' | 'verified'>;
  size?: number;
  ring?: boolean;
}

/** Gradient initials avatar (real profile photos arrive with Supabase Storage in Phase 2). */
export function Avatar({ profile, size = 40, ring = false }: Props) {
  const { colors } = useTheme();
  const inner = ring ? size - 6 : size;
  return (
    <View
      style={[
        styles.wrap,
        ring && { width: size, height: size, borderRadius: size / 2, borderWidth: 2, borderColor: colors.live, padding: 1 },
      ]}
    >
      <LinearGradient
        colors={[profile.tint[0], profile.tint[1]]}
        style={{ width: inner - (ring ? 2 : 0), height: inner - (ring ? 2 : 0), borderRadius: size, alignItems: 'center', justifyContent: 'center' }}
      >
        <Text style={{ color: '#fff', fontWeight: '700', fontSize: size * 0.36 }}>{initials(profile.name)}</Text>
      </LinearGradient>
      {profile.verified && (
        <View style={[styles.badge, { backgroundColor: colors.surface }]}>
          <Ionicons name="checkmark-circle" size={Math.max(12, size * 0.32)} color={colors.primary} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', right: -2, bottom: -2, borderRadius: 99 },
});
