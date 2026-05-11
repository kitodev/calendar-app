import { TimeLabel } from '@/components/molecules/time-label';
import { DayCell } from '@/components/molecules/day-cell';
import { getAppointmentForCell, formatDateISO, isWeekend, getWeekDays } from '@/lib/calendar';
import type { Appointment } from '@/api/mockApi';

type Props = {
  hour: number;
  appointments: Appointment[];
  isEmpty?: boolean;
};

const weekDays = getWeekDays();

export const CalendarHourRow = ({ hour, appointments, isEmpty = false }: Props) => (
  <div className="flex border-b border-gray-100">
    <TimeLabel hour={hour} />
    {weekDays.map((day, idx) => {
      const appointment = getAppointmentForCell(appointments, formatDateISO(day), hour);
      return (
        <DayCell
          key={idx}
          appointment={appointment}
          isWeekend={isWeekend(idx)}
          isEmpty={isEmpty}
        />
      );
    })}
  </div>
);
