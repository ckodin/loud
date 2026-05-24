import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { BreathingRing } from '../components/BreathingRing';
import { DBMeter } from '../components/DBMeter';
import { useAudioMeter } from '../hooks/useAudioMeter';
import { useSettings } from '../hooks/useSettings';
import { useStreak } from '../hooks/useStreak';
import { colors, radii } from '../theme/tokens';

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function encText(db: number, targetLo: number, targetHi: number) {
  if (db >= targetHi) return 'Excellent — that\'s the target';
  if (db >= targetLo) return 'That\'s wonderful — keep going';
  return 'Speak a little louder';
}

export function SustainedScreen() {
  const nav = useNavigation<any>();
  const { settings } = useSettings();
  const { recordPractice } = useStreak();
  const { isRecording, displayDb, peakDb, durationSec, start, stop } = useAudioMeter();
  const [longestHold, setLongestHold] = useState(0);
  const holdStartRef = useRef<number | null>(null);

  const dotOpacity = useSharedValue(0.3);

  useEffect(() => {
    if (isRecording) {
      dotOpacity.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 700, easing: Easing.inOut(Easing.ease) }),
          withTiming(0.3, { duration: 700, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        false
      );
      holdStartRef.current = Date.now();
    } else {
      dotOpacity.value = withTiming(0.3);
    }
  }, [isRecording]);

  const dotStyle = useAnimatedStyle(() => ({ opacity: dotOpacity.value }));

  const handleStart = async () => {
    const granted = await start();
    if (!granted) {
      Alert.alert('Microphone needed', 'Please allow microphone access in Settings to use voice exercises.');
    }
  };

  const handleDone = async () => {
    const held = holdStartRef.current ? Math.round((Date.now() - holdStartRef.current) / 1000) : durationSec;
    await stop();
    const best = Math.max(longestHold, held);
    setLongestHold(best);
    await recordPractice();
    nav.navigate('Complete', { durationSec, longestHold: best });
  };

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Sustained voice</Text>
          <TouchableOpacity onPress={() => nav.goBack()} style={styles.closeBtn} hitSlop={8}>
            <Text style={styles.closeX}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* Listening indicator */}
        <View style={styles.listeningRow}>
          <Animated.View style={[styles.dot, dotStyle]} />
          <Text style={styles.listeningText}>
            {isRecording ? 'We can hear you' : 'Tap below to start'}
          </Text>
        </View>

        {/* Breathing ring */}
        <View style={styles.ringArea}>
          <BreathingRing size={260} speaking={isRecording} label="ah" />
        </View>

        {/* dB meter */}
        <View style={styles.meterArea}>
          <DBMeter db={displayDb} targetLo={settings.targetLo} targetHi={settings.targetHi} />
        </View>

        {/* Timer + encouragement */}
        <View style={styles.timerArea}>
          <Text style={styles.timer}>{formatTime(durationSec)}</Text>
          <Text style={styles.encouragement}>
            {isRecording ? encText(displayDb, settings.targetLo, settings.targetHi) : 'Hold the "ah" sound for as long as feels easy'}
          </Text>
        </View>

        {/* CTA */}
        <View style={styles.ctaArea}>
          {!isRecording ? (
            <TouchableOpacity style={styles.btnPrimary} onPress={handleStart} activeOpacity={0.85}>
              <Text style={styles.btnPrimaryText}>Start</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.btnOutline} onPress={handleDone} activeOpacity={0.85}>
              <Text style={styles.btnOutlineText}>Done</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    height: 50,
  },
  eyebrow: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 13,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  closeBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  closeX: { fontSize: 18, color: colors.ink2 },

  listeningRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.sageDeep,
  },
  listeningText: {
    fontFamily: 'Geist_500Medium',
    fontSize: 13,
    color: colors.sageDeep,
    letterSpacing: 0.1,
  },

  ringArea: { alignItems: 'center', marginTop: 24 },

  meterArea: { paddingHorizontal: 24, marginTop: 28 },

  timerArea: { alignItems: 'center', marginTop: 20 },
  timer: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 52,
    letterSpacing: -1.5,
    color: colors.ink,
    lineHeight: 52,
  },
  encouragement: {
    fontFamily: 'Geist_400Regular',
    fontSize: 14,
    color: colors.muted,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 32,
  },

  ctaArea: { paddingHorizontal: 24, marginTop: 24 },
  btnPrimary: {
    minHeight: 68,
    borderRadius: radii.pill,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimaryText: { fontFamily: 'Geist_500Medium', fontSize: 19, color: colors.paper, letterSpacing: -0.2 },
  btnOutline: {
    minHeight: 68,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.lineStrong,
  },
  btnOutlineText: { fontFamily: 'Geist_500Medium', fontSize: 19, color: colors.ink, letterSpacing: -0.2 },
});
