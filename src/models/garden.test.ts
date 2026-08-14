import { describe, expect, it } from 'vitest';
import { computeGardenStats, computeGardenTrees, DAILY_CAP, MONTHLY_CAP } from './garden';
import type { SalaahLog } from './salaahLog';

const now = new Date('2026-08-14T12:00:00Z');

function log(prayer: SalaahLog['prayer'], day: string, hour = 8): SalaahLog {
  return {
    id: `${prayer}-${day}-${hour}`,
    prayer,
    status: 'offered',
    loggedAt: `${day}T${String(hour).padStart(2, '0')}:00:00.000Z`,
  };
}

describe('garden', () => {
  it('caps daily trees at 5', () => {
    const entries = Array.from({ length: 8 }, (_, i) => log('fajr', '2026-08-14', i));
    const stats = computeGardenStats(entries, now);
    expect(stats.dailyBreakdown['2026-08-14']).toBe(DAILY_CAP);
    expect(stats.treeCount).toBe(DAILY_CAP);
  });

  it('caps monthly trees at 140', () => {
    const entries: SalaahLog[] = [];
    for (let d = 1; d <= 30; d++) {
      const day = `2026-08-${String(d).padStart(2, '0')}`;
      for (const p of ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const) {
        entries.push(log(p, day));
      }
    }
    const stats = computeGardenStats(entries, now);
    expect(stats.treeCount).toBe(MONTHLY_CAP);
  });

  it('maps logs to tree infos', () => {
    const entries = [log('fajr', '2026-08-14'), log('maghrib', '2026-08-14')];
    const trees = computeGardenTrees(entries, now);
    expect(trees).toHaveLength(2);
    expect(trees[0].prayer).toBe('fajr');
  });
});
