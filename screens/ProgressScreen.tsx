import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStreak } from '../hooks/useStreak';
import { colors, shadows, radii } from '../theme/tokens';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function ProgressScreen() {
  const { streak } = useStreak();
  const practiced = streak.weekDays.filter(Boolean).length;
  const maxH = 120;

  const heights = streak.weekDays.map((d) => (d ? 0.7 + Math.random() * 0.3 : 0));

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.sub}>This week</Text>
          <Text style={styles.big}>
            {practiced}<Text style={styles.bigMuted}>/7</Text>
          </Text>
          <Text style={styles.meta}>days practiced</Text>
        </View>

        <View style={[styles.chart, shadows.e1]}>
          <View style={styles.bars}>
            {streak.weekDays.map((d, i) => (
              <View key={i} style={styles.barCol}>
                {d ? (
                  <View style={[styles.bar, { height: maxH * heights[i], backgroundColor: colors.sage }]} />
                ) : (
                  <View style={styles.barEmpty} />
                )}
              </View>
            ))}
          </View>
          <View style={styles.dayLabels}>
            {DAYS.map((d, i) => (
              <Text key={i} style={styles.dayLabel}>{d}</Text>
            ))}
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, shadows.e1]}>
            <Text style={styles.statLabel}>Current streak</Text>
            <Text style={styles.statVal}>{streak.currentStreak} days</Text>
          </View>
          <View style={[styles.statCard, shadows.e1]}>
            <Text style={styles.statLabel}>Days this week</Text>
            <Text style={styles.statVal}>{practiced} / 7</Text>
          </View>
        </View>

        <View style={styles.note}>
          <Text style={styles.noteTitle}>A note from Loud</Text>
          <Text style={styles.noteBody}>
            Every session adds up. Keep showing up and you'll notice the difference.
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  safe: { flex: 1 },
  header: { paddingHorizontal: 28, marginTop: 24, marginBottom: 20 },
  sub: { fontFamily: 'Geist_400Regular', fontSize: 14, color: colors.muted, marginBottom: 4 },
  big: { fontFamily: 'Geist_600SemiBold', fontSize: 68, letterSpacing: -2, lineHeight: 68, color: colors.ink },
  bigMuted: { color: colors.muted },
  meta: { fontFamily: 'Geist_400Regular', fontSize: 15, color: colors.ink2, marginTop: 4 },

  chart: {
    marginHorizontal: 20,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 20,
    paddingBottom: 16,
  },
  bars: { flexDirection: 'row', alignItems: 'flex-end', height: 120, gap: 8 },
  barCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', height: '100%' },
  bar: { width: '100%', borderRadius: 6 },
  barEmpty: { width: '100%', height: 6, backgroundColor: colors.paper2, borderRadius: 3 },
  dayLabels: { flexDirection: 'row', marginTop: 12, gap: 8 },
  dayLabel: { flex: 1, textAlign: 'center', fontFamily: 'Geist_500Medium', fontSize: 13, color: colors.muted },

  statsRow: { flexDirection: 'row', marginHorizontal: 20, marginTop: 12, gap: 10 },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 20,
  },
  statLabel: { fontFamily: 'Geist_400Regular', fontSize: 13, color: colors.muted, marginBottom: 6 },
  statVal: { fontFamily: 'Geist_600SemiBold', fontSize: 36, letterSpacing: -0.8, color: colors.ink, lineHeight: 38 },

  note: {
    marginHorizontal: 20,
    marginTop: 12,
    backgroundColor: colors.sageSoft,
    borderRadius: radii.lg,
    padding: 18,
    paddingHorizontal: 20,
  },
  noteTitle: { fontFamily: 'Geist_600SemiBold', fontSize: 14, color: colors.sageDeep, marginBottom: 4, letterSpacing: 0.1 },
  noteBody: { fontFamily: 'Geist_400Regular', fontSize: 15, lineHeight: 22, color: colors.ink2 },
});
