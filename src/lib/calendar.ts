import type { Appointment } from '@/api/mockApi';

export const CALENDAR_START_HOUR = 8;
export const CALENDAR_END_HOUR = 20;

// Fixed week derived from the mock data
const WEEK_START_DATE = '2025-04-07';

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export const getWeekDays = (): Date[] => {
  const start = new Date(WEEK_START_DATE);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
};

export const formatDateISO = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const formatHour = (hour: number): string =>
  `${String(hour).padStart(2, '0')}:00`;

export const formatDayHeader = (date: Date, index: number): { day: string; date: string } => ({
  day: DAY_NAMES[index],
  date: `${date.getDate()} ${MONTH_NAMES[date.getMonth()]}`,
});

export const getAppointmentForCell = (
  appointments: Appointment[],
  dateISO: string,
  hour: number,
): Appointment | undefined =>
  appointments.find((a) => a.date === dateISO && a.startHour === hour);

export const isWeekend = (index: number): boolean => index === 5 || index === 6;

export type HourGroup = {
  startHour: number;
  endHour: number;
  isEmpty: boolean;
};

export const groupHours = (appointments: Appointment[]): HourGroup[] => {
  const groups: HourGroup[] = [];
  let i = CALENDAR_START_HOUR;

  while (i < CALENDAR_END_HOUR) {
    const isEmpty = !appointments.some((a) => a.startHour <= i && i < a.endHour);
    let j = i + 1;

    while (j < CALENDAR_END_HOUR) {
      const nextEmpty = !appointments.some((a) => a.startHour === j);
      if (nextEmpty !== isEmpty) break;
      j++;
    }

    groups.push({ startHour: i, endHour: j, isEmpty });
    i = j;
  }

  return groups;
};
