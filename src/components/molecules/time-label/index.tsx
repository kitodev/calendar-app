import { formatHour } from '@/lib/calendar';

type Props = {
  hour: number;
};

export const TimeLabel = ({ hour }: Props) => (
  <div className="flex w-20 shrink-0 items-start justify-end pr-3 pt-2">
    <span className="font-mono text-xs text-gray-400">{formatHour(hour)}</span>
  </div>
);
