import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { config, isSupabaseConfigured, isVideoConfigured } from '@/config';
import type { Role } from '@/types';
import { useAppState } from '@/state/AppState';
import { useTheme } from '@/theme/ThemeProvider';
import { Chip, PreviewBanner, SectionHeader } from '@/components/ui';

const roles: { id: Role; label: string }[] = [
  { id: 'customer', label: 'Customer' },
  { id: 'seller', label: 'Seller' },
  { id: 'creator', label: 'Creator' },
];

function StatusRow({ label, ok }: { label: string; ok: boolean }) {
  const { colors } = useTheme();
  return (
    <View style={styles.statusRow}>
      <Text style={{ color: colors.text, flex: 1 }}>{label}</Text>
      <Text style={{ color: ok ? colors.success : colors.textMuted, fontWeight: '700' }}>{ok ? 'Connected' : 'Not connected'}</Text>
    </View>
  );
}

export default function Profile() {
  const { colors } = useTheme();
  const { role, setRole } = useAppState();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingVertical: 12, paddingBottom: 40, gap: 16 }}>
        <SectionHeader title="Profile" />
        <PreviewBanner>Sign-in, profiles and addresses are built in Phase 2. Until then you can preview each account type below.</PreviewBanner>

        <View style={{ gap: 8 }}>
          <Text style={[styles.label, { color: colors.textMuted }]}>PREVIEW AS (DEMO ONLY)</Text>
          <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 16 }}>
            {roles.map((r) => <Chip key={r.id} label={r.label} selected={role === r.id} onPress={() => setRole(r.id)} />)}
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.textMuted }]}>SERVICE STATUS</Text>
          <StatusRow label="Supabase (auth, database)" ok={isSupabaseConfigured} />
          <StatusRow label="Live video provider" ok={isVideoConfigured} />
          <StatusRow label="Razorpay payments" ok={false} />
        </View>

        <Text style={{ color: colors.textMuted, fontSize: 12, textAlign: 'center' }}>{config.appName} · working title · v0.1.0 (Phase 1)</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 11, fontWeight: '800', letterSpacing: 0.8, paddingHorizontal: 16 },
  card: { marginHorizontal: 16, padding: 14, borderRadius: 16, borderWidth: StyleSheet.hairlineWidth, gap: 10 },
  statusRow: { flexDirection: 'row', alignItems: 'center' },
});
