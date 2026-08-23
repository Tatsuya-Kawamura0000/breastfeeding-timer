export type AppData = {
  isInitialized: boolean;
  baseTime: number | null; // Timestamp
  isSixHourMode: boolean;
  sixHourNextTime: number | null; // Timestamp
};

export const defaultAppData: AppData = {
  isInitialized: false,
  baseTime: null,
  isSixHourMode: false,
  sixHourNextTime: null,
};

export const FOUR_HOURS_MS = 4 * 60 * 60 * 1000;
export const TWO_HOURS_MS = 2 * 60 * 60 * 1000;
export const SIX_HOURS_MS = 6 * 60 * 60 * 1000;

export function getNextNormalFeedingTime(baseTime: number, now: number): number {
  if (now < baseTime) {
    return baseTime;
  }
  
  const diff = now - baseTime;
  const intervalsPassed = Math.floor(diff / FOUR_HOURS_MS);
  let nextTime = baseTime + (intervalsPassed + 1) * FOUR_HOURS_MS;
  
  if (nextTime <= now) {
    nextTime += FOUR_HOURS_MS;
  }
  
  return nextTime;
}

export function getScheduledFeedingTimes(nextFeedingTime: number): number[] {
  const scheduledTimes: number[] = [];

  // 次の授乳時刻から4時間後を起点にする
  let scheduledTime = nextFeedingTime + FOUR_HOURS_MS;

  // 「次の授乳時刻から24時間以内」の予定をすべて追加
  const endTime = nextFeedingTime + 24 * 60 * 60 * 1000 - 1;

  while (scheduledTime <= endTime) {
    scheduledTimes.push(scheduledTime);
    scheduledTime += FOUR_HOURS_MS;
  }

  return scheduledTimes;
}


/**
 * Returns the most recent scheduled feeding time on the normal 4-hour cycle.
 * If the configured base time has not arrived yet, it remains the best value
 * to show when editing.
 */
export function getLatestNormalFeedingTime(baseTime: number, now: number): number {
  if (now < baseTime) {
    return baseTime;
  }

  const intervalsPassed = Math.floor((now - baseTime) / FOUR_HOURS_MS);
  return baseTime + intervalsPassed * FOUR_HOURS_MS;
}

export function calculateState(data: AppData, now: number): AppData {
  if (!data.isInitialized || data.baseTime === null) {
    return data;
  }

  const newData = { ...data };

  if (newData.isSixHourMode && newData.sixHourNextTime !== null) {
    if (now >= newData.sixHourNextTime) {
      newData.baseTime = newData.sixHourNextTime;
      newData.isSixHourMode = false;
      newData.sixHourNextTime = null;
    }
  }

  return newData;
}

export function activateSixHourMode(data: AppData, now: number): AppData {
  if (!data.isInitialized || data.baseTime === null || data.isSixHourMode) {
    return data;
  }

  const normalNext = getNextNormalFeedingTime(data.baseTime, now);
  const sixHourNext = normalNext + TWO_HOURS_MS;

  return {
    ...data,
    isSixHourMode: true,
    sixHourNextTime: sixHourNext,
  };
}

export function deactivateSixHourMode(data: AppData): AppData {
  if (!data.isInitialized || !data.isSixHourMode || data.sixHourNextTime === null) {
    return data;
  }

  return {
    ...data,
    baseTime: data.sixHourNextTime - TWO_HOURS_MS,
    isSixHourMode: false,
    sixHourNextTime: null,
  };
}

export function formatTime(timestamp: number): string {
  const d = new Date(timestamp);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function createDateFromTime(hours: number, minutes: number, now: number): number {
  const d = new Date(now);
  d.setHours(hours, minutes, 0, 0);
  
  let ts = d.getTime();
  if (ts - now > 12 * 60 * 60 * 1000) {
    ts -= 24 * 60 * 60 * 1000;
  }
  return ts;
}
