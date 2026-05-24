import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, radii } from '../theme/tokens';

const { width } = Dimensions.get('window');

type Props = { navigation: NativeStackNavigationProp<any> };

export function WelcomeScreen({ navigation }: Props) {
  return (
    <View style={styles.root}>
      {/* Background blobs */}
      <View style={styles.blob1} />
      <View style={styles.blob2} />

      <SafeAreaView style={styles.safe}>
        {/* Wordmark */}
        <View style={styles.wordmarkArea}>
          <Text style={styles.tagline}>Daily voice practice</Text>
          <Text style={styles.wordmark}>Loud</Text>
        </View>

        {/* Bottom CTA */}
        <View style={styles.bottom}>
          <Text style={styles.headline}>
            A practice companion{'\n'}for your voice — every{'\n'}day, on your own time.
          </Text>
          <TouchableOpacity
            style={[styles.btn, styles.btnPrimary]}
            onPress={() => navigation.navigate('OnboardingValue')}
            activeOpacity={0.85}
          >
            <Text style={styles.btnPrimaryText}>Get started</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, styles.btnGhost]}
            onPress={() => navigation.navigate('Main')}
            activeOpacity={0.7}
          >
            <Text style={styles.btnGhostText}>I already have an account</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  blob1: {
    position: 'absolute',
    top: -120,
    left: (width - 560) / 2,
    width: 560,
    height: 560,
    borderRadius: 280,
    backgroundColor: colors.claySoft,
  },
  blob2: {
    position: 'absolute',
    top: -60,
    left: (width - 440) / 2,
    width: 440,
    height: 440,
    borderRadius: 220,
    backgroundColor: colors.sageSoft,
    opacity: 0.7,
  },
  safe: { flex: 1 },
  wordmarkArea: {
    marginTop: 80,
    alignItems: 'center',
  },
  tagline: {
    fontSize: 13,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.muted,
    fontFamily: 'Geist_500Medium',
    marginBottom: 18,
  },
  wordmark: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 84,
    lineHeight: 80,
    color: colors.ink,
    letterSpacing: -3,
  },
  bottom: {
    position: 'absolute',
    bottom: 0,
    left: 24,
    right: 24,
    paddingBottom: 32,
  },
  headline: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 28,
    lineHeight: 34,
    color: colors.ink,
    marginBottom: 36,
    letterSpacing: -0.4,
  },
  btn: {
    minHeight: 64,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  btnPrimary: { backgroundColor: colors.ink },
  btnPrimaryText: { fontFamily: 'Geist_500Medium', fontSize: 19, color: colors.paper, letterSpacing: -0.2 },
  btnGhost: { marginTop: 4 },
  btnGhostText: { fontFamily: 'Geist_500Medium', fontSize: 19, color: colors.ink2, letterSpacing: -0.2 },
});
