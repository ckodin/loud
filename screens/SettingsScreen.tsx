import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useSettings } from '../hooks/useSettings';
import { colors, radii, shadows } from '../theme/tokens';

function Row({ label, value, onPress, last }: { label: string; value: string; onPress?: () => void; last?: boolean }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.row, last && styles.rowLast]}
      activeOpacity={onPress ? 0.6 : 1}
    >
      <Text style={styles.rowLabel}>{label}</Text>
      <View style={styles.rowRight}>
        <Text style={styles.rowValue}>{value}</Text>
        {onPress && <Text style={styles.rowChevron}>›</Text>}
      </View>
    </TouchableOpacity>
  );
}

export function SettingsScreen() {
  const nav = useNavigation<any>();
  const { settings, updateSettings } = useSettings();

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Settings</Text>

          {/* Daily reminder */}
          <Text style={styles.sectionLabel}>Daily reminder</Text>
          <View style={[styles.card, shadows.e1]}>
            <View style={[styles.row, styles.toggleRow]}>
              <View>
                <Text style={styles.rowLabel}>Remind me to practise</Text>
                <Text style={styles.toggleSub}>One gentle reminder a day</Text>
              </View>
              <Switch
                value={true}
                onValueChange={() => {}}
                trackColor={{ true: colors.sage, false: colors.paper2 }}
                thumbColor={colors.white}
              />
            </View>
            <Row label="Time" value={`${settings.reminderHour}:${String(settings.reminderMinute).padStart(2, '0')}`} />
            <Row label="Sound" value="Soft chime" last />
          </View>

          {/* Practice */}
          <Text style={styles.sectionLabel}>Practice</Text>
          <View style={[styles.card, shadows.e1]}>
            <Row
              label="Loudness target"
              value={`${settings.targetLo} – ${settings.targetHi} dB`}
              onPress={() => nav.navigate('LoudnessTarget')}
            />
            <Row label="Daily goal" value="5 minutes" />
            <Row label="Text size" value="Larger" />
            <Row label="Voice example" value="Warm female" last />
          </View>

          {/* Care team */}
          <Text style={styles.sectionLabel}>Care team</Text>
          <View style={[styles.card, shadows.e1]}>
            <Row label="Share progress with…" value="Off" last />
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  safe: { flex: 1 },
  scroll: { paddingBottom: 100 },
  title: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 34,
    letterSpacing: -0.8,
    color: colors.ink,
    paddingHorizontal: 24,
    marginTop: 16,
    marginBottom: 8,
  },
  sectionLabel: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 12,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.muted,
    paddingHorizontal: 28,
    paddingBottom: 10,
    marginTop: 24,
  },
  card: {
    marginHorizontal: 20,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    overflow: 'hidden',
  },
  row: {
    paddingVertical: 20,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  rowLast: { borderBottomWidth: 0 },
  toggleRow: { alignItems: 'center' },
  rowLabel: { fontFamily: 'Geist_500Medium', fontSize: 17, color: colors.ink },
  toggleSub: { fontFamily: 'Geist_400Regular', fontSize: 14, color: colors.muted, marginTop: 2 },
  rowRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rowValue: { fontFamily: 'Geist_400Regular', fontSize: 15, color: colors.muted },
  rowChevron: { fontSize: 20, color: colors.muted2, marginLeft: 2 },
});
