import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme/tokens';

type Props = { n: number; active: number };

export function StepDots({ n, active }: Props) {
  return (
    <View style={styles.row}>
      {Array.from({ length: n }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            { width: i === active ? 24 : 8, backgroundColor: i === active ? colors.ink : colors.muted2, opacity: i === active ? 1 : 0.5 },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, justifyContent: 'center' },
  dot: { height: 8, borderRadius: 4 },
});
