import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as Notifications from 'expo-notifications';
import { NavBack } from '../components/NavBack';
import { StepDots } from '../components/StepDots';
import { useSettings } from '../hooks/useSettings';
import { colors, radii, shadows } from '../theme/tokens';

type Props = { navigation: NativeStackNavigationProp<any> };

const TIMES = [
  { label: 'Morning',   sub: '7 – 10 am',     hour: 8,  minute: 0 },
  { label: 'Midday',    sub: '11 am – 1 pm',  hour: 11, minute: 30 },
  { label: 'Afternoon', sub: '2 – 5 pm',       hour: 14, minute: 0 },
  { label: 'Evening',   sub: '6 – 8 pm',       hour: 18, minute: 30 },
];

export function OnboardingTimeScreen({ navigation }: Props) {
  const [selected, setSelected] = useState(1);
  const { updateSettings } = useSettings();

  const handleContinue = async () => {
    const t = TIMES[selected];
    await updateSettings({
      reminderHour: t.hour,
      reminderMinute: t.minute,
      onboarded: true,
    });

    const { status } = await Notifications.requestPermissionsAsync();
    if (status === 'granted') {
      await Notifications.cancelAllScheduledNotificationsAsync();
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Time to practise',
          body: "Your voice is ready when you are. Today's session takes five minutes.",
          sound: true,
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour: t.hour,
          minute: t.minute,
        },
      });
    }

    navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe}>
        <NavBack title="2 of 3" />

        <View style={styles.header}>
          <Text style={styles.h1}>When works{'\n'}best for you?</Text>
          <Text style={styles.sub}>
            We'll send one gentle reminder a day. You can change this any time.
          </Text>
        </View>

        <View style={styles.options}>
          {TIMES.map((t, i) => {
            const sel = i === selected;
            return (
              <TouchableOpacity
                key={t.label}
                onPress={() => setSelected(i)}
                activeOpacity={0.8}
                style={[
                  styles.option,
                  sel ? styles.optionSelected : styles.optionDefault,
                  sel ? shadows.e2 : shadows.e1,
                ]}
              >
                <View>
                  <Text style={[styles.optionLabel, sel && styles.optionLabelSel]}>{t.label}</Text>
                  <Text style={[styles.optionSub, sel && styles.optionSubSel]}>{t.sub}</Text>
                </View>
                <View style={[styles.check, sel && styles.checkSel]}>
                  {sel && (
                    <Text style={styles.checkMark}>✓</Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.bottom}>
          <StepDots n={3} active={1} />
          <TouchableOpacity style={styles.btn} onPress={handleContinue} activeOpacity={0.85}>
            <Text style={styles.btnText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  safe: { flex: 1 },
  header: { paddingHorizontal: 28, marginTop: 36 },
  h1: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 40,
    lineHeight: 44,
    letterSpacing: -1,
    color: colors.ink,
    marginBottom: 12,
  },
  sub: {
    fontFamily: 'Geist_400Regular',
    fontSize: 17,
    lineHeight: 26,
    color: colors.muted,
  },
  options: { marginTop: 28, paddingHorizontal: 20, gap: 10 },
  option: {
    padding: 22,
    paddingHorizontal: 24,
    borderRadius: radii.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionDefault: { backgroundColor: colors.surface },
  optionSelected: { backgroundColor: colors.ink },
  optionLabel: { fontFamily: 'Geist_500Medium', fontSize: 20, color: colors.ink, marginBottom: 2 },
  optionLabelSel: { color: colors.paper },
  optionSub: { fontFamily: 'Geist_400Regular', fontSize: 14, color: colors.muted },
  optionSubSel: { color: colors.paper, opacity: 0.7 },
  check: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.lineStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkSel: { backgroundColor: colors.paper, borderWidth: 0 },
  checkMark: { fontSize: 14, color: colors.ink, fontFamily: 'Geist_600SemiBold' },
  bottom: {
    position: 'absolute',
    bottom: 0,
    left: 24,
    right: 24,
    paddingBottom: 32,
    gap: 16,
  },
  btn: {
    minHeight: 64,
    borderRadius: radii.pill,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: { fontFamily: 'Geist_500Medium', fontSize: 19, color: colors.paper, letterSpacing: -0.2 },
});
