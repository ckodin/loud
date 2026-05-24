import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StreakBar } from '../components/StreakBar';
import { useStreak } from '../hooks/useStreak';
import { colors, radii, shadows } from '../theme/tokens';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function greet() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function todayLabel() {
  return new Date().toLocaleDateString('en-GB', { weekday: 'long', month: 'long', day: 'numeric' });
}

export function HomeScreen() {
  const nav = useNavigation<any>();
  const { streak } = useStreak();

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.date}>{todayLabel()}</Text>
            <Text style={styles.greeting}>{greet()}</Text>
          </View>

          {/* Today's practice card */}
          <TouchableOpacity
            style={styles.practiceCard}
            onPress={() => nav.navigate('Sustained')}
            activeOpacity={0.9}
          >
            <View style={styles.cardBlob1} />
            <View style={styles.cardBlob2} />
            <View style={styles.cardContent}>
              <Text style={styles.cardEyebrow}>Today's practice</Text>
              <Text style={styles.cardTitle}>Sustained voice</Text>
              <Text style={styles.cardMeta}>5 minutes · 3 exercises</Text>
              <TouchableOpacity
                style={styles.beginBtn}
                onPress={() => nav.navigate('Sustained')}
                activeOpacity={0.85}
              >
                <Text style={styles.beginText}>Begin</Text>
                <Text style={styles.beginArrow}>→</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>

          {/* Streak card */}
          <View style={[styles.streakCard, shadows.e1]}>
            <View>
              <Text style={styles.streakLabel}>This week</Text>
              <Text style={styles.streakCount}>{streak.currentStreak} day{streak.currentStreak !== 1 ? 's' : ''}, in a row</Text>
            </View>
            <StreakBar weekDays={streak.weekDays} />
          </View>

          {/* Also today */}
          <Text style={styles.sectionLabel}>Also today</Text>
          {[
            ['Read a short passage', '2 min · optional'],
            ['How is your voice today?', '30 sec check-in'],
          ].map(([title, meta], i) => (
            <View key={i} style={[styles.alsoCard, shadows.e1]}>
              <View>
                <Text style={styles.alsoTitle}>{title}</Text>
                <Text style={styles.alsoMeta}>{meta}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  safe: { flex: 1 },
  scroll: { paddingBottom: 100, paddingTop: 16 },
  header: { paddingHorizontal: 24, marginBottom: 20 },
  date: { fontFamily: 'Geist_400Regular', fontSize: 14, color: colors.muted, marginBottom: 2 },
  greeting: { fontFamily: 'Geist_600SemiBold', fontSize: 30, letterSpacing: -0.8, color: colors.ink, lineHeight: 34 },

  practiceCard: {
    marginHorizontal: 20,
    backgroundColor: colors.ink,
    borderRadius: 36,
    padding: 28,
    paddingBottom: 26,
    overflow: 'hidden',
    ...shadows.e2,
  },
  cardBlob1: {
    position: 'absolute',
    right: -80,
    top: -80,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: colors.clay,
    opacity: 0.55,
  },
  cardBlob2: {
    position: 'absolute',
    right: -40,
    top: -40,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: colors.clay,
    opacity: 0.85,
  },
  cardContent: { position: 'relative' },
  cardEyebrow: {
    fontFamily: 'Geist_500Medium',
    fontSize: 13,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    color: colors.paper,
    opacity: 0.55,
    marginBottom: 12,
  },
  cardTitle: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: 38,
    letterSpacing: -0.8,
    color: colors.paper,
    lineHeight: 42,
    marginBottom: 6,
    maxWidth: 240,
  },
  cardMeta: { fontFamily: 'Geist_400Regular', fontSize: 16, color: colors.paper, opacity: 0.7, marginBottom: 32 },
  beginBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.clay,
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: radii.pill,
    alignSelf: 'flex-start',
    minHeight: 52,
  },
  beginText: { fontFamily: 'Geist_500Medium', fontSize: 18, color: colors.surface, letterSpacing: -0.2 },
  beginArrow: { fontSize: 18, color: colors.surface },

  streakCard: {
    marginHorizontal: 20,
    marginTop: 14,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 18,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  streakLabel: { fontFamily: 'Geist_400Regular', fontSize: 14, color: colors.muted },
  streakCount: { fontFamily: 'Geist_500Medium', fontSize: 18, marginTop: 2, color: colors.ink },

  sectionLabel: {
    marginHorizontal: 24,
    marginTop: 28,
    marginBottom: 10,
    fontFamily: 'Geist_600SemiBold',
    fontSize: 12,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  alsoCard: {
    marginHorizontal: 20,
    marginBottom: 10,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 18,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  alsoTitle: { fontFamily: 'Geist_500Medium', fontSize: 17, color: colors.ink, marginBottom: 2 },
  alsoMeta: { fontFamily: 'Geist_400Regular', fontSize: 14, color: colors.muted },
  chevron: { fontSize: 22, color: colors.muted2, marginRight: 4 },
});
