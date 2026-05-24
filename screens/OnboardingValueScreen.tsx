import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { NavBack } from '../components/NavBack';
import { StepDots } from '../components/StepDots';
import { colors, radii, shadows } from '../theme/tokens';

type Props = { navigation: NativeStackNavigationProp<any> };

const ITEMS = [
  { title: 'Hold a steady "ah"', sub: 'Long vowels build vocal stamina.' },
  { title: 'Speak everyday phrases', sub: 'Read short sentences in a clear voice.' },
  { title: 'Track how you feel', sub: 'A quiet check-in after every session.' },
];

export function OnboardingValueScreen({ navigation }: Props) {
  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe}>
        <NavBack title="1 of 3" />

        <View style={styles.header}>
          <Text style={styles.h1}>Three small things{'\n'}every day</Text>
          <Text style={styles.sub}>
            Loud guides you through your voice exercises at home. You set the pace.
          </Text>
        </View>

        <View style={styles.cards}>
          {ITEMS.map((item, i) => (
            <View key={i} style={[styles.card, shadows.e1]}>
              <Text style={styles.num}>{i + 1}</Text>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSub}>{item.sub}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.bottom}>
          <StepDots n={3} active={0} />
          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate('OnboardingTime')}
            activeOpacity={0.85}
          >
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
  cards: {
    marginTop: 28,
    paddingHorizontal: 20,
    gap: 12,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 20,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  num: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 28,
    color: colors.clay,
    width: 36,
    letterSpacing: -0.5,
  },
  cardText: { flex: 1 },
  cardTitle: { fontFamily: 'Geist_500Medium', fontSize: 17, color: colors.ink, marginBottom: 2 },
  cardSub: { fontFamily: 'Geist_400Regular', fontSize: 15, color: colors.muted, lineHeight: 21 },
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
