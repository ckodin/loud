import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { colors } from '../theme/tokens';

type Props = {
  size?: number;
  speaking?: boolean;
  label?: string;
  dbLevel?: number; // 40–100, drives ring scale dynamically when speaking
};

const CYCLE = 3000;

export function BreathingRing({ size = 280, speaking = false, label, dbLevel }: Props) {
  const outerScale = useSharedValue(1);
  const midScale = useSharedValue(1);
  const innerScale = useSharedValue(1);

  useEffect(() => {
    if (speaking) {
      outerScale.value = withRepeat(
        withSequence(
          withTiming(1.22, { duration: CYCLE / 2, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: CYCLE / 2, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        false
      );
      midScale.value = withRepeat(
        withSequence(
          withTiming(1.14, { duration: CYCLE / 2, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: CYCLE / 2, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        false
      );
      innerScale.value = withRepeat(
        withSequence(
          withTiming(1.08, { duration: CYCLE / 2, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: CYCLE / 2, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        false
      );
    } else {
      outerScale.value = withTiming(1);
      midScale.value = withTiming(1);
      innerScale.value = withTiming(1);
    }
  }, [speaking]);

  const outerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: outerScale.value }],
  }));
  const midStyle = useAnimatedStyle(() => ({
    transform: [{ scale: midScale.value }],
  }));
  const innerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: innerScale.value }],
  }));

  const ringBase = size * 0.5;
  const outerInset = -size * 0.143; // ~-40 on 280
  const midInset = -size * 0.036;   // ~-10 on 280
  const innerInset = size * 0.143;  // ~40 on 280

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.ring,
          {
            position: 'absolute',
            top: outerInset, left: outerInset, right: outerInset, bottom: outerInset,
            borderRadius: 9999,
            backgroundColor: colors.sageSoft,
            opacity: 0.5,
          },
          outerStyle,
        ]}
      />
      <Animated.View
        style={[
          styles.ring,
          {
            position: 'absolute',
            top: midInset, left: midInset, right: midInset, bottom: midInset,
            borderRadius: 9999,
            backgroundColor: colors.sageSoft,
          },
          midStyle,
        ]}
      />
      <Animated.View
        style={[
          styles.ring,
          {
            position: 'absolute',
            top: innerInset, left: innerInset, right: innerInset, bottom: innerInset,
            borderRadius: 9999,
            backgroundColor: colors.sage,
          },
          innerStyle,
        ]}
      />
      {label && (
        <Text style={[styles.label, { fontSize: size * 0.23 }]}>{label}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
  ring: {},
  label: {
    fontFamily: 'Geist_600SemiBold',
    color: colors.surface,
    letterSpacing: -1,
    zIndex: 2,
  },
});
