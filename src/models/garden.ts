import type { SalaahLog } from './salaahLog';
import { prayerLabel } from './prayer';

export const DAILY_CAP = 5;
export const MONTHLY_CAP = 140;

export interface GardenTreeInfo {
  id: string;
  plantedAt: Date;
  prayer: SalaahLog['prayer'];
  prayerLabel: string;
}

export interface GardenStats {
  monthStart: Date;
  treeCount: number;
  monthlyCap: number;
  dailyCap: number;
  dailyBreakdown: Record<string, number>;
  progress: number;
}

function monthKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function dayKey(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function getMonthStart(date = new Date()): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function computeGardenStats(entries: SalaahLog[], now = new Date()): GardenStats {
  const monthStart = getMonthStart(now);
  const currentMonth = monthKey(now);

  const successEntries = entries
    .filter((e) => e.status === 'offered')
    .filter((e) => monthKey(new Date(e.loggedAt)) === currentMonth)
    .sort((a, b) => new Date(a.loggedAt).getTime() - new Date(b.loggedAt).getTime());

  const dailyBreakdown: Record<string, number> = {};
  for (const entry of successEntries) {
    const dk = dayKey(new Date(entry.loggedAt));
    dailyBreakdown[dk] = Math.min(DAILY_CAP, (dailyBreakdown[dk] ?? 0) + 1);
  }

  const cappedCount = Object.values(dailyBreakdown).reduce((sum, n) => sum + n, 0);
  const treeCount = Math.min(MONTHLY_CAP, cappedCount);

  return {
    monthStart,
    treeCount,
    monthlyCap: MONTHLY_CAP,
    dailyCap: DAILY_CAP,
    dailyBreakdown,
    progress: treeCount / MONTHLY_CAP,
  };
}

export function computeGardenTrees(entries: SalaahLog[], now = new Date()): GardenTreeInfo[] {
  const monthStart = getMonthStart(now);
  const currentMonth = monthKey(now);

  const offered = entries
    .filter((e) => e.status === 'offered')
    .filter((e) => monthKey(new Date(e.loggedAt)) === currentMonth)
    .sort((a, b) => new Date(a.loggedAt).getTime() - new Date(b.loggedAt).getTime());

  const byDay: Record<string, number> = {};
  const planted: SalaahLog[] = [];

  for (const entry of offered) {
    const dk = dayKey(new Date(entry.loggedAt));
    const count = byDay[dk] ?? 0;
    if (count < DAILY_CAP) {
      byDay[dk] = count + 1;
      planted.push(entry);
    }
  }

  return planted.slice(0, MONTHLY_CAP).map((entry) => {
    const plantedAt = new Date(entry.loggedAt);
    return {
      id: entry.id,
      plantedAt,
      prayer: entry.prayer,
      prayerLabel: prayerLabel(entry.prayer, plantedAt),
    };
  });
}
