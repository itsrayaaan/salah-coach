import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { SalaahLog } from '../models/salaahLog';
import { createLog } from '../models/salaahLog';
import type { PrayerId } from '../models/prayer';
import { computeGardenStats, computeGardenTrees } from '../models/garden';

const LOGS_KEY = '@salahcoach/logs';
const SETTINGS_KEY = '@salahcoach/settings';

export interface AppSettings {
  hideCameraPreview: boolean;
  hasSeenOnboarding: boolean;
}

const DEFAULT_SETTINGS: AppSettings = {
  hideCameraPreview: true,
  hasSeenOnboarding: false,
};

export function useSalahStore() {
  const [logs, setLogs] = useState<SalaahLog[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [rawLogs, rawSettings] = await Promise.all([
          AsyncStorage.getItem(LOGS_KEY),
          AsyncStorage.getItem(SETTINGS_KEY),
        ]);
        if (rawLogs) setLogs(JSON.parse(rawLogs));
        if (rawSettings) setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(rawSettings) });
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  const persistLogs = useCallback(async (next: SalaahLog[]) => {
    setLogs(next);
    await AsyncStorage.setItem(LOGS_KEY, JSON.stringify(next));
  }, []);

  const persistSettings = useCallback(async (next: AppSettings) => {
    setSettings(next);
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
  }, []);

  const logPrayer = useCallback(
    async (prayer: PrayerId) => {
      const today = new Date().toISOString().slice(0, 10);
      const alreadyLogged = logs.some(
        (l) =>
          l.prayer === prayer &&
          l.status === 'offered' &&
          l.loggedAt.slice(0, 10) === today,
      );
      if (alreadyLogged) return false;
      await persistLogs([...logs, createLog(prayer)]);
      return true;
    },
    [logs, persistLogs],
  );

  const unlogPrayer = useCallback(
    async (prayer: PrayerId) => {
      const today = new Date().toISOString().slice(0, 10);
      const next = logs.filter(
        (l) =>
          !(
            l.prayer === prayer &&
            l.status === 'offered' &&
            l.loggedAt.slice(0, 10) === today
          ),
      );
      await persistLogs(next);
    },
    [logs, persistLogs],
  );

  const isLoggedToday = useCallback(
    (prayer: PrayerId) => {
      const today = new Date().toISOString().slice(0, 10);
      return logs.some(
        (l) =>
          l.prayer === prayer &&
          l.status === 'offered' &&
          l.loggedAt.slice(0, 10) === today,
      );
    },
    [logs],
  );

  const updateSettings = useCallback(
    async (patch: Partial<AppSettings>) => {
      await persistSettings({ ...settings, ...patch });
    },
    [settings, persistSettings],
  );

  const clearAllData = useCallback(async () => {
    await persistLogs([]);
  }, [persistLogs]);

  const gardenStats = useMemo(() => computeGardenStats(logs), [logs]);
  const gardenTrees = useMemo(() => computeGardenTrees(logs), [logs]);

  return {
    loaded,
    logs,
    settings,
    gardenStats,
    gardenTrees,
    logPrayer,
    unlogPrayer,
    isLoggedToday,
    updateSettings,
    clearAllData,
  };
}

export type SalahStore = ReturnType<typeof useSalahStore>;
