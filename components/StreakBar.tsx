import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme/tokens';

type Props = { weekDays: boolean[] };

export function StreakBar({ weekDays }: Props) {
  return (
    <View style={styles.row}>
      {weekDays.map((done, i) => (
        <View
          key={i}
          style={[styles.pill, { backgroundColor: done ? colors.sage : colors.paper2 }]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 6 },
  pill: { width: 14, height: 28, borderRadius: 7 },
});
