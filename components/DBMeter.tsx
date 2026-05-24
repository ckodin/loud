import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/tokens';

type Props = {
  db: number;        // current value 40–100
  targetLo: number;
  targetHi: number;
};

const MIN = 40;
const MAX = 100;
const SPAN = MAX - MIN;

export function DBMeter({ db, targetLo, targetHi }: Props) {
  const filledPct = ((db - MIN) / SPAN) * 100;
  const loPct = ((targetLo - MIN) / SPAN) * 100;
  const hiPct = ((targetHi - MIN) / SPAN) * 100;
  const inRange = db >= targetLo && db <= targetHi;

  return (
    <View>
      {/* Readout row */}
      <View style={styles.readoutRow}>
        <View style={styles.readoutLeft}>
          <Text style={[styles.dbBig, { color: inRange ? colors.sageDeep : colors.ink2 }]}>
            {db}
          </Text>
          <Text style={styles.dbUnit}>dB</Text>
        </View>
        <View style={styles.targetBox}>
          <Text style={styles.targetLabel}>Target</Text>
          <Text style={styles.targetRange}>
            {targetLo} – {targetHi} dB
          </Text>
        </View>
      </View>

      {/* Bar */}
      <View style={styles.trackContainer}>
        {/* Base track */}
        <View style={styles.track} />
        {/* Target zone */}
        <View
          style={[
            styles.targetZone,
            { left: `${loPct}%`, width: `${hiPct - loPct}%` },
          ]}
        />
        {/* Fill */}
        <View
          style={[
            styles.fill,
            { width: `${Math.min(filledPct, 100)}%`, backgroundColor: inRange ? colors.sage : colors.muted2 },
          ]}
        />
        {/* Indicator pin */}
        <View style={[styles.pin, { left: `${Math.min(filledPct, 97)}%` }]} />
      </View>

      {/* Scale ticks */}
      <View style={styles.ticks}>
        {[40, 50, targetLo, targetHi, 100].map((v) => (
          <Text
            key={v}
            style={[
              styles.tick,
              (v === targetLo || v === targetHi) && styles.tickTarget,
            ]}
          >
            {v}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  readoutRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  readoutLeft: { flexDirection: 'row', alignItems: 'flex-end', gap: 6 },
  dbBig: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 56,
    lineHeight: 56,
    letterSpacing: -1.5,
  },
  dbUnit: {
    fontFamily: 'Geist_500Medium',
    fontSize: 17,
    color: colors.muted,
    marginBottom: 6,
  },
  targetBox: { alignItems: 'flex-end' },
  targetLabel: {
    fontSize: 11,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.muted,
    marginBottom: 2,
    fontFamily: 'Geist_500Medium',
  },
  targetRange: {
    fontSize: 14,
    color: colors.ink2,
    fontFamily: 'Geist_500Medium',
  },
  trackContainer: {
    height: 22,
    position: 'relative',
    marginBottom: 8,
  },
  track: {
    position: 'absolute',
    inset: 0,
    borderRadius: 11,
    backgroundColor: colors.paper2,
  } as any,
  targetZone: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    borderRadius: 11,
    backgroundColor: colors.sageSoft,
  },
  fill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    borderRadius: 11,
    opacity: 0.85,
  },
  pin: {
    position: 'absolute',
    top: -3,
    bottom: -3,
    width: 10,
    borderRadius: 5,
    backgroundColor: colors.ink,
    shadowColor: colors.paper,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 3,
    elevation: 2,
  },
  ticks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tick: {
    fontSize: 11,
    color: colors.muted,
    fontFamily: 'Geist_400Regular',
    letterSpacing: 0.2,
  },
  tickTarget: {
    color: colors.sageDeep,
    fontFamily: 'Geist_600SemiBold',
  },
});
