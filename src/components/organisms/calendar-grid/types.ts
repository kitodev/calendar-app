import type { HourGroup } from '@/lib/calendar';

export type RowItem =
  | { type: 'hour'; hour: number; isEmpty: boolean }
  | { type: 'collapsedGroup'; group: HourGroup; isExpanded: boolean };
