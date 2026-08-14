export type PrayerId = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export const PRAYERS: { id: PrayerId; label: string; icon: string }[] = [
  { id: 'fajr', label: 'Fajr', icon: 'weather-night' },
  { id: 'dhuhr', label: 'Dhuhr', icon: 'white-balance-sunny' },
  { id: 'asr', label: 'Asr', icon: 'weather-sunset' },
  { id: 'maghrib', label: 'Maghrib', icon: 'weather-sunset-down' },
  { id: 'isha', label: 'Isha', icon: 'moon-waning-crescent' },
];

export function prayerLabel(id: PrayerId, date: Date): string {
  if (id === 'dhuhr' && date.getDay() === 5) return "Jumu'ah";
  return PRAYERS.find((p) => p.id === id)?.label ?? id;
}
