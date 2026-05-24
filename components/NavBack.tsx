import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/tokens';

type Props = { title?: string };

export function NavBack({ title }: Props) {
  const nav = useNavigation();
  return (
    <View style={styles.row}>
      <TouchableOpacity onPress={() => nav.goBack()} style={styles.btn} hitSlop={8}>
        <ChevronLeft />
      </TouchableOpacity>
      {title ? <Text style={styles.title}>{title}</Text> : <View style={styles.spacer} />}
      <View style={styles.spacer} />
    </View>
  );
}

function ChevronLeft() {
  return (
    <View style={styles.chevron}>
      <View style={[styles.arm, { transform: [{ rotate: '-45deg' }, { translateY: 3 }] }]} />
      <View style={[styles.arm, { transform: [{ rotate: '45deg' }, { translateY: -3 }] }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
    paddingHorizontal: 20,
  },
  btn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontFamily: 'Geist_500Medium',
    color: colors.ink2,
    letterSpacing: -0.1,
  },
  spacer: { width: 44 },
  chevron: { width: 22, height: 22, alignItems: 'center', justifyContent: 'center' },
  arm: {
    position: 'absolute',
    width: 2,
    height: 10,
    backgroundColor: colors.ink,
    borderRadius: 1,
  },
});
