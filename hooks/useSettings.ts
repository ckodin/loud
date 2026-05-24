import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState, useCallback } from 'react';

export type Settings = {
  targetLo: number;
  targetHi: number;
  reminderHour: number;
  reminderMinute: number;
  onboarded: boolean;
};

const DEFAULTS: Settings = {
  targetLo: 65,
  targetHi: 85,
  reminderHour: 11,
  reminderMinute: 30,
  onboarded: false,
};

const KEY = '@loud_settings';

export function useSettings() {
  const [settings, setSettingsState] = useState<Settings>(DEFAULTS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => {
      if (raw) {
        try {
          setSettingsState({ ...DEFAULTS, ...JSON.parse(raw) });
        } catch {}
      }
      setLoaded(true);
    });
  }, []);

  const updateSettings = useCallback(async (patch: Partial<Settings>) => {
    setSettingsState((prev) => {
      const next = { ...prev, ...patch };
      AsyncStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { settings, updateSettings, loaded };
}
