import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useStreak } from '../hooks/useStreak';
import { colors, radii, shadows } from '../theme/tokens';

const { width } = Dimensions.get('window');

function formatDur(sec: number) {
  if (sec < 60) return `${sec}s`;
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

export function CompleteScreen() {
  const nav = useNavigation<any>();
  const route = useRoute<any>();
  const { streak } = useStreak();
  const { durationSec = 0, longestHold = 0 } = route.params ?? {};

  const stats = [
    [formatDur(durationSec), 'practiced'],
    [`${longestHold}s`, 'longest "ah"'],
    [String(streak.currentStreak), 'day streak'],
  ];

  return (
    <View style={styles.root}>
      <View style={styles.glow} />
      <SafeAreaView style={styles.safe}>
        <View style={styles.checkArea}>
          <Text style={styles.check}>✓</Text>
        </View>

        <View style={styles.textArea}>
          <Text style={styles.h1}>Beautifully done.</Text>
          <Text style={styles.sub}>
            {streak.currentStreak > 1
              ? `That's ${streak.currentStreak} days in a row — the most you've practised yet.`
              : "Every session counts. Come back tomorrow to build your streak."}
          </Text>
        </View>

        <View style={styles.statsRow}>
          {stats.map(([val, label], i) => (
            <View key={i} style={[styles.statCard, shadows.e1]}>
              <Text style={styles.statVal}>{val}</Text>
              <Text style={styles.statLabel}>{label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.btns}>
          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={() => nav.reset({ index: 0, routes: [{ name: 'Main' }] })}
            activeOpacity={0.85}
          >
            <Text style={styles.btnPrimaryText}>Back to home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnGhost} activeOpacity={0.7}>
            <Text style={styles.btnGhostText}>Send to my therapist</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  glow: {
    position: 'absolute',
    top: 80,
    left: (width - 480) / 2,
    width: 480,
    height: 480,
    borderRadius: 240,
    backgroundColor: colors.sageSoft,
    opacity: 0.7,
  },
  safe: { flex: 1 },
  checkArea: { alignItems: 'center', marginTop: 80 },
  check: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 96,
    lineHeight: 96,
    color: colors.sageDeep,
    letterSpacing: -2,
  },
  textArea: { paddingHorizontal: 28, marginTop: 32, alignItems: 'center' },
  h1: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 44,
    lineHeight: 48,
    letterSpacing: -1,
    color: colors.ink,
    textAlign: 'center',
    marginBottom: 14,
  },
  sub: {
    fontFamily: 'Geist_400Regular',
    fontSize: 18,
    lineHeight: 27,
    color: colors.ink2,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 36,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 18,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  statVal: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 28,
    letterSpacing: -0.5,
    color: colors.ink,
    marginBottom: 4,
  },
  statLabel: { fontFamily: 'Geist_400Regular', fontSize: 12, color: colors.muted, letterSpacing: 0.1, textAlign: 'center' },
  btns: {
    position: 'absolute',
    bottom: 0,
    left: 24,
    right: 24,
    paddingBottom: 32,
    gap: 8,
  },
  btnPrimary: {
    minHeight: 64,
    borderRadius: radii.pill,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimaryText: { fontFamily: 'Geist_500Medium', fontSize: 19, color: colors.paper, letterSpacing: -0.2 },
  btnGhost: { minHeight: 52, alignItems: 'center', justifyContent: 'center' },
  btnGhostText: { fontFamily: 'Geist_500Medium', fontSize: 18, color: colors.ink2, letterSpacing: -0.2 },
});
