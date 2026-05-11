import { cn } from '@/lib/cn';
import { formatHour } from '@/lib/calendar';
import type { Appointment } from '@/api/mockApi';

type Props = {
  appointment: Appointment;
  className?: string;
};

export const AppointmentChip = ({ appointment, className }: Props) => {
  const { title, startHour, endHour } = appointment;
  const isMultiHour = endHour - startHour > 1;

  return (
    <div
      className={cn(
        'flex h-full flex-col justify-center overflow-hidden rounded border border-indigo-200 bg-indigo-50 px-2 py-1',
        className,
      )}
    >
      <span className="truncate text-xs font-semibold text-indigo-800">{title}</span>
      {isMultiHour && (
        <span className="mt-0.5 text-[10px] text-indigo-500">
          {formatHour(startHour)}–{formatHour(endHour)}
        </span>
      )}
    </div>
  );
};
