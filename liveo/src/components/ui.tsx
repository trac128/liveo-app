import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/theme/ThemeProvider';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

export function SectionHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: { label: string; onPress: () => void } }) {
  const { colors } = useTheme();
  return (
    <View style={s.sectionRow}>
      <View style={{ flex: 1 }}>
        <Text style={[s.sectionTitle, { color: colors.text }]} accessibilityRole="header">{title}</Text>
        {subtitle ? <Text style={[s.sectionSub, { color: colors.textMuted }]}>{subtitle}</Text> : null}
      </View>
      {action && (
        <Pressable onPress={action.onPress} hitSlop={8} accessibilityRole="button">
          <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 13 }}>{action.label}</Text>
        </Pressable>
      )}
    </View>
  );
}

export function Chip({ label, icon, selected, onPress }: { label: string; icon?: IconName; selected?: boolean; onPress?: () => void }) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      style={[s.chip, { backgroundColor: selected ? colors.primary : colors.surface, borderColor: selected ? colors.primary : colors.border }]}
    >
      {icon && <Ionicons name={icon} size={15} color={selected ? colors.onPrimary : colors.text} />}
      <Text style={{ color: selected ? colors.onPrimary : colors.text, fontWeight: '600', fontSize: 13 }}>{label}</Text>
    </Pressable>
  );
}

export function EmptyState({ icon, title, message }: { icon: IconName; title: string; message: string }) {
  const { colors } = useTheme();
  return (
    <View style={s.empty}>
      <View style={[s.emptyIcon, { backgroundColor: colors.surfaceAlt }]}>
        <Ionicons name={icon} size={30} color={colors.textMuted} />
      </View>
      <Text style={[s.emptyTitle, { color: colors.text }]}>{title}</Text>
      <Text style={[s.emptyMsg, { color: colors.textMuted }]}>{message}</Text>
    </View>
  );
}

/** Honest labelling: shown wherever a feature is a preview rather than the real integration. */
export function PreviewBanner({ children }: { children: React.ReactNode }) {
  const { colors } = useTheme();
  return (
    <View style={[s.banner, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
      <Ionicons name="information-circle-outline" size={18} color={colors.accent} />
      <Text style={[s.bannerText, { color: colors.textMuted }]}>{children}</Text>
    </View>
  );
}

export function PrimaryButton({ label, onPress, disabled, variant = 'solid', icon }: { label: string; onPress: () => void; disabled?: boolean; variant?: 'solid' | 'outline'; icon?: IconName }) {
  const { colors } = useTheme();
  const solid = variant === 'solid';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [
        s.btn,
        { backgroundColor: solid ? colors.primary : 'transparent', borderColor: colors.primary, opacity: disabled ? 0.45 : pressed ? 0.85 : 1 },
      ]}
    >
      {icon && <Ionicons name={icon} size={18} color={solid ? colors.onPrimary : colors.primary} />}
      <Text style={{ color: solid ? colors.onPrimary : colors.primary, fontWeight: '800', fontSize: 15 }}>{label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  sectionRow: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 16, marginBottom: 12 },
  sectionTitle: { fontSize: 19, fontWeight: '800', letterSpacing: -0.3 },
  sectionSub: { fontSize: 12, marginTop: 2 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 99, borderWidth: 1 },
  empty: { alignItems: 'center', paddingVertical: 48, paddingHorizontal: 32, gap: 8 },
  emptyIcon: { width: 68, height: 68, borderRadius: 34, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  emptyTitle: { fontSize: 17, fontWeight: '700' },
  emptyMsg: { fontSize: 14, textAlign: 'center', lineHeight: 20 },
  banner: { flexDirection: 'row', gap: 8, alignItems: 'flex-start', padding: 12, borderRadius: 12, borderWidth: 1, marginHorizontal: 16 },
  bannerText: { flex: 1, fontSize: 12, lineHeight: 17 },
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, paddingHorizontal: 20, borderRadius: 14, borderWidth: 1.5 },
});
