import type { PrayerId } from './prayer';

export type LogStatus = 'offered' | 'missed';

export interface SalaahLog {
  id: string;
  prayer: PrayerId;
  status: LogStatus;
  loggedAt: string;
}

export function createLog(prayer: PrayerId, status: LogStatus = 'offered'): SalaahLog {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    prayer,
    status,
    loggedAt: new Date().toISOString(),
  };
}
