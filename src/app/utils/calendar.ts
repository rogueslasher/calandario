export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const MONTH_IMAGES: Record<number, string> = {
  0: '/images/january.png',
  1: '/images/february.png',
  2: '/images/march.png',
  3: '/images/april.png',
  4: '/images/may.png',
  5: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=800&fit=crop',
  6: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1200&h=800&fit=crop',
  7: 'https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=1200&h=800&fit=crop',
  8: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=800&fit=crop',
  9: 'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=1200&h=800&fit=crop',
  10: 'https://images.unsplash.com/photo-1510272839903-a505e7b59688?w=1200&h=800&fit=crop',
  11: 'https://images.unsplash.com/photo-1482003297000-b7f3907ebb07?w=1200&h=800&fit=crop',
};

export interface Holiday {
  date: number;
  month: number;
  name: string;
  emoji: string;
}

export const HOLIDAYS: Holiday[] = [
  { date: 1, month: 0, name: "New Year's Day", emoji: '🎉' },
  { date: 14, month: 1, name: "Valentine's Day", emoji: '❤️' },
  { date: 17, month: 2, name: "St. Patrick's Day", emoji: '🍀' },
  { date: 1, month: 3, name: "April Fools' Day", emoji: '🤡' },
  { date: 1, month: 4, name: 'May Day', emoji: '🌸' },
  { date: 21, month: 5, name: 'Summer Solstice', emoji: '☀️' },
  { date: 4, month: 6, name: 'Independence Day', emoji: '🎆' },
  { date: 15, month: 7, name: 'Assumption Day', emoji: '✨' },
  { date: 22, month: 8, name: 'Autumn Equinox', emoji: '🍂' },
  { date: 31, month: 9, name: 'Halloween', emoji: '🎃' },
  { date: 11, month: 10, name: "Veterans Day", emoji: '🎖️' },
  { date: 25, month: 11, name: 'Christmas', emoji: '🎄' },
  { date: 31, month: 11, name: "New Year's Eve", emoji: '🥂' },
];

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(year: number, month: number): number {
  // Returns 0=Mon, 1=Tue, ..., 6=Sun (ISO)
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1;
}

export function isSameDay(d1: Date, d2: Date): boolean {
  return d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();
}

export function isDateInRange(date: Date, start: Date | null, end: Date | null): boolean {
  if (!start || !end) return false;
  const time = date.getTime();
  return time > start.getTime() && time < end.getTime();
}

export function isToday(year: number, month: number, day: number): boolean {
  const today = new Date();
  return today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;
}

export function getHoliday(month: number, day: number): Holiday | undefined {
  return HOLIDAYS.find(h => h.month === month && h.date === day);
}

export function formatDateRange(start: Date | null, end: Date | null): string {
  if (!start) return 'No dates selected';
  const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' };
  const startStr = start.toLocaleDateString('en-US', options);
  if (!end || isSameDay(start, end)) return startStr;
  const endStr = end.toLocaleDateString('en-US', options);
  return `${startStr} — ${endStr}`;
}
