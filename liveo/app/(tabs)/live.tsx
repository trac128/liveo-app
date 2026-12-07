import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View, Pressable, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { getProfile, livestreams, products } from '@/data/sample';
import { formatStartsIn } from '@/lib/format';
import { isVideoConfigured } from '@/config';
import { useAppState } from '@/state/AppState';
import { useTheme } from '@/theme/ThemeProvider';
import { Chip, PreviewBanner, PrimaryButton, SectionHeader } from '@/components/ui';
import { LiveCard } from '@/components/LiveCard';

/** Customers: live + schedule. Sellers/creators: host console (setup form; streaming itself is Phase 5). */
export default function LiveTab() {
  const { role } = useAppState();
  const isHost = role === 'seller' || role === 'creator';
  return isHost ? <HostConsole /> : <LiveSchedule />;
}

function LiveSchedule() {
  const { colors } = useTheme();
  const router = useRouter();
  const { reminders, toggleReminder } = useAppState();
  const live = livestreams.filter((l) => l.status === 'live');
  const upcoming = livestreams.filter((l) => l.status === 'upcoming');
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingVertical: 12, paddingBottom: 32 }}>
        <SectionHeader title="Live & upcoming" subtitle="Tap a stream to watch and shop" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingHorizontal: 16, marginBottom: 24 }}>
          {live.map((l) => <LiveCard key={l.id} stream={l} width={165} />)}
        </View>
        <SectionHeader title="Schedule" />
        {upcoming.map((s) => (
          <View key={s.id} style={[styles.row, { borderColor: colors.border, backgroundColor: colors.surface }]}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 12 }}>{formatStartsIn(s.startsInMin ?? 0)}</Text>
              <Text style={{ color: colors.text, fontWeight: '700' }}>{s.title}</Text>
              <Text style={{ color: colors.textMuted, fontSize: 12 }}>{getProfile(s.hostId)?.name}</Text>
            </View>
            <Chip label={reminders.has(s.id) ? 'Reminder set' : 'Remind me'} selected={reminders.has(s.id)} onPress={() => toggleReminder(s.id)} />
          </View>
        ))}
        <View style={{ height: 8 }} />
        <PrimaryButton label="Open a live room" variant="outline" icon="play-circle-outline" onPress={() => router.push({ pathname: '/live/[id]', params: { id: live[0]?.id ?? 'l1' } })} />
      </ScrollView>
    </SafeAreaView>
  );
}

function HostConsole() {
  const { colors } = useTheme();
  const { role } = useAppState();
  const [title, setTitle] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);

  const titleError = title.trim().length < 5 ? 'Give your stream a title (at least 5 characters).' : null;
  const productError = picked.length === 0 ? 'Pick at least one product to sell.' : null;
  const togglePick = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const start = () => {
    setTouched(true);
    if (titleError || productError) return;
    Alert.alert(
      'Streaming is not connected yet',
      isVideoConfigured
        ? 'Starting a stream.'
        : 'Your setup is valid, but no video provider (Agora / 100ms) is wired in. Real streaming is built in Phase 5.',
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingVertical: 12, paddingBottom: 40, gap: 16 }} keyboardShouldPersistTaps="handled">
        <SectionHeader title="Go live" subtitle={role === 'creator' ? 'Sell your own or promote partner products' : 'Showcase your catalogue live'} />
        <PreviewBanner>Setup form only. No camera, microphone or video provider is connected in Phase 1, so nothing can be broadcast yet.</PreviewBanner>
        <View style={{ paddingHorizontal: 16, gap: 6 }}>
          <Text style={{ color: colors.text, fontWeight: '700' }}>Stream title</Text>
          <TextInput value={title} onChangeText={setTitle} placeholder="e.g. Festive saree edit" placeholderTextColor={colors.textMuted} maxLength={80}
            style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: touched && titleError ? colors.danger : colors.border }]} />
          {touched && titleError && <Text style={{ color: colors.danger, fontSize: 12 }}>{titleError}</Text>}
        </View>
        <View style={{ gap: 8 }}>
          <Text style={{ color: colors.text, fontWeight: '700', paddingHorizontal: 16 }}>Products to feature</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 16 }}>
            {products.filter((p) => p.stock > 0).map((p) => (
              <Chip key={p.id} label={`${p.glyph} ${p.name}`} selected={picked.includes(p.id)} onPress={() => togglePick(p.id)} />
            ))}
          </View>
          {touched && productError && <Text style={{ color: colors.danger, fontSize: 12, paddingHorizontal: 16 }}>{productError}</Text>}
        </View>
        <View style={{ paddingHorizontal: 16 }}>
          <PrimaryButton label="Start stream" icon="videocam" onPress={start} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: 16, marginBottom: 10, padding: 12, borderRadius: 14, borderWidth: StyleSheet.hairlineWidth },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15 },
});
