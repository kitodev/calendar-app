import { cn } from '@/lib/cn';
import { AppointmentChip } from '@/components/atoms/appointment-chip';
import type { Appointment } from '@/api/mockApi';

type Props = {
  appointment?: Appointment;
  isWeekend?: boolean;
  isEmpty?: boolean;
};

export const DayCell = ({ appointment, isWeekend = false, isEmpty = false }: Props) => {
  const duration = appointment ? appointment.endHour - appointment.startHour : 1;

  return (
    <div
      className={cn(
        'relative h-14 min-w-0 flex-1 border-l border-gray-100',
        isWeekend && 'bg-slate-50',
        isEmpty && !isWeekend && 'bg-gray-50',
        isEmpty && isWeekend && 'bg-slate-100',
      )}
    >
      {appointment && (
        <div
          className="absolute inset-x-1 top-1 z-10"
          style={{ height: `calc(${duration} * 3.5rem - 0.5rem)` }}
        >
          <AppointmentChip appointment={appointment} />
        </div>
      )}
    </div>
  );
};
