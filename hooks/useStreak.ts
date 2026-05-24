import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState, useCallback } from 'react';

type StreakData = {
  lastPracticeDate: string | null; // ISO date string YYYY-MM-DD
  currentStreak: number;
  weekDays: boolean[]; // Mon–Sun, true = practiced
};

const DEFAULTS: StreakData = {
  lastPracticeDate: null,
  currentStreak: 0,
  weekDays: [false, false, false, false, false, false, false],
};

const KEY = '@loud_streak';

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function weekDayIndex(dateStr: string) {
  // 0 = Monday … 6 = Sunday (matches design pill order)
  const d = new Date(dateStr);
  return (d.getDay() + 6) % 7;
}

export function useStreak() {
  const [data, setData] = useState<StreakData>(DEFAULTS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => {
      if (raw) {
        try {
          setData({ ...DEFAULTS, ...JSON.parse(raw) });
        } catch {}
      }
      setLoaded(true);
    });
  }, []);

  const recordPractice = useCallback(async () => {
    const today = todayISO();
    setData((prev) => {
      const wasYesterday = (() => {
        if (!prev.lastPracticeDate) return false;
        const last = new Date(prev.lastPracticeDate);
        const diff = (new Date(today).getTime() - last.getTime()) / 86400000;
        return diff === 1;
      })();

      const alreadyToday = prev.lastPracticeDate === today;
      if (alreadyToday) return prev;

      const newStreak = wasYesterday ? prev.currentStreak + 1 : 1;

      // Reset week array if the current week doesn't include today's Monday
      const todayMon = getMondayOf(today);
      const prevMon = prev.lastPracticeDate ? getMondayOf(prev.lastPracticeDate) : null;
      const weekDays = todayMon !== prevMon
        ? [false, false, false, false, false, false, false]
        : [...prev.weekDays];

      weekDays[weekDayIndex(today)] = true;

      const next: StreakData = {
        lastPracticeDate: today,
        currentStreak: newStreak,
        weekDays,
      };
      AsyncStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { streak: data, recordPractice, loaded };
}

function getMondayOf(dateStr: string) {
  const d = new Date(dateStr);
  const day = d.getDay();
  const diff = (day + 6) % 7;
  d.setDate(d.getDate() - diff);
  return d.toISOString().slice(0, 10);
}
