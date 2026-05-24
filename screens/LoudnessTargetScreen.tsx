import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, PanResponder } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NavBack } from '../components/NavBack';
import { useSettings } from '../hooks/useSettings';
import { colors, radii, shadows } from '../theme/tokens';

const MIN = 40;
const MAX = 100;
const SPAN = MAX - MIN;
const TRACK_W = 320; // approx; panresponder uses layout from onLayout

export function LoudnessTargetScreen() {
  const nav = useNavigation<any>();
  const { settings, updateSettings } = useSettings();
  const [lo, setLo] = useState(settings.targetLo);
  const [hi, setHi] = useState(settings.targetHi);
  const [trackWidth, setTrackWidth] = useState(TRACK_W);

  const pct = (v: number) => ((v - MIN) / SPAN) * 100;

  function clampStep(v: number) {
    return Math.round(Math.max(MIN, Math.min(MAX, v)));
  }

  const loPan = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, g) => {
      const dx = g.dx;
      const delta = (dx / trackWidth) * SPAN;
      setLo((prev) => clampStep(Math.min(prev + delta, hi - 5)));
    },
  });

  const hiPan = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, g) => {
      const dx = g.dx;
      const delta = (dx / trackWidth) * SPAN;
      setHi((prev) => clampStep(Math.max(prev + delta, lo + 5)));
    },
  });

  const handleSave = async () => {
    await updateSettings({ targetLo: lo, targetHi: hi });
    nav.goBack();
  };

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe}>
        <NavBack title="Settings" />

        <View style={styles.body}>
          <Text style={styles.eyebrow}>Loudness target</Text>
          <Text style={styles.h1}>Where you're aiming.</Text>
          <Text style={styles.sub}>
            The band turns sand when your voice is inside this range. Most people work up from just below conversational speech.
          </Text>
        </View>

        {/* Big readout */}
        <View style={styles.readout}>
          <Text style={styles.readoutNum}>
            {lo}<Text style={styles.readoutMuted}> – </Text>{hi}
          </Text>
          <Text style={styles.readoutUnit}>decibels</Text>
        </View>

        {/* Slider */}
        <View
          style={styles.sliderArea}
          onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}
        >
          <View style={styles.track} />
          <View
            style={[
              styles.zone,
              { left: `${pct(lo)}%`, width: `${pct(hi) - pct(lo)}%` },
            ]}
          />
          {/* Lo handle */}
          <View
            style={[styles.handle, { left: `${pct(lo)}%`, marginLeft: -16 }]}
            {...loPan.panHandlers}
          />
          {/* Hi handle */}
          <View
            style={[styles.handle, { left: `${pct(hi)}%`, marginLeft: -16 }]}
            {...hiPan.panHandlers}
          />
        </View>

        {/* Scale */}
        <View style={styles.scale}>
          {[40, 55, 70, 85, 100].map((v) => (
            <Text key={v} style={styles.scaleTick}>{v}</Text>
          ))}
        </View>

        {/* Baseline note */}
        <View style={[styles.baseCard, shadows.e1]}>
          <Text style={styles.baseTitle}>From your baseline</Text>
          <Text style={styles.baseSub}>
            Set when you started. Recalibrate every few weeks as your voice changes.
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.btns}>
          <TouchableOpacity style={styles.btnPrimary} onPress={handleSave} activeOpacity={0.85}>
            <Text style={styles.btnPrimaryText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnGhost} activeOpacity={0.7}>
            <Text style={styles.btnGhostText}>Recalibrate from scratch</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  safe: { flex: 1 },
  body: { paddingHorizontal: 28, marginTop: 24 },
  eyebrow: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 12,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.muted,
    marginBottom: 12,
  },
  h1: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: -0.8,
    color: colors.ink,
    marginBottom: 14,
  },
  sub: {
    fontFamily: 'Geist_400Regular',
    fontSize: 16,
    lineHeight: 24,
    color: colors.ink2,
  },
  readout: { alignItems: 'center', marginTop: 32, marginBottom: 32 },
  readoutNum: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 72,
    lineHeight: 72,
    letterSpacing: -2,
    color: colors.ink,
  },
  readoutMuted: { color: colors.muted, fontFamily: 'Geist_500Medium' },
  readoutUnit: { fontFamily: 'Geist_400Regular', fontSize: 15, color: colors.muted, marginTop: 6, letterSpacing: 0.1 },

  sliderArea: {
    height: 32,
    marginHorizontal: 28,
    position: 'relative',
    justifyContent: 'center',
  },
  track: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 12,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.paper2,
  },
  zone: {
    position: 'absolute',
    top: 8,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.sageSoft,
    borderWidth: 1,
    borderColor: 'rgba(30,39,36,0.06)',
  },
  handle: {
    position: 'absolute',
    top: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.ink,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 4,
    borderColor: colors.paper,
  },
  scale: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 28,
    marginTop: 16,
  },
  scaleTick: { fontFamily: 'Geist_400Regular', fontSize: 12, color: colors.muted, letterSpacing: 0.2 },

  baseCard: {
    marginHorizontal: 20,
    marginTop: 28,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 14,
    paddingHorizontal: 18,
  },
  baseTitle: { fontFamily: 'Geist_500Medium', fontSize: 12, color: colors.muted, letterSpacing: 0.1, marginBottom: 2 },
  baseSub: { fontFamily: 'Geist_400Regular', fontSize: 13, color: colors.ink2, lineHeight: 18 },

  btns: {
    position: 'absolute',
    bottom: 0,
    left: 24,
    right: 24,
    paddingBottom: 32,
    gap: 12,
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
