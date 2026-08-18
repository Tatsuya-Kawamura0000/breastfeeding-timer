import { useState, useEffect } from 'react';
import type { AppData } from '../utils/time';
import { defaultAppData, calculateState } from '../utils/time';

const STORAGE_KEY = 'breastfeeding_timer_data';

export function useAppStorage() {
  const [data, setData] = useState<AppData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Recalculate on load
        return calculateState(parsed, Date.now());
      } catch (e) {
        console.error('Failed to parse saved data', e);
      }
    }
    return defaultAppData;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  // Periodic recalculation (e.g. every minute) to keep state fresh even if app is open
  useEffect(() => {
    const interval = setInterval(() => {
      setData((current) => calculateState(current, Date.now()));
    }, 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // Expose a method to manually force recalculation (useful on focus)
  const refreshState = () => {
    setData((current) => calculateState(current, Date.now()));
  };

  useEffect(() => {
    const handleFocus = () => refreshState();
    window.addEventListener('focus', handleFocus);
    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        refreshState();
      }
    });
    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('visibilitychange', refreshState);
    };
  }, []);

  return { data, setData, refreshState };
}
