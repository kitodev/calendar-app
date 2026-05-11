import { cn } from '@/lib/cn';
import { formatDayHeader, getWeekDays, isWeekend } from '@/lib/calendar';

export const CalendarHeader = () => {
  const weekDays = getWeekDays();

  return (
    <div className="sticky top-0 z-10 flex border-b border-gray-200 bg-white shadow-sm">
      <div className="w-20 shrink-0" />
      {weekDays.map((day, idx) => {
        const { day: dayName, date } = formatDayHeader(day, idx);
        const weekend = isWeekend(idx);

        return (
          <div
            key={idx}
            className={cn(
              'flex flex-1 flex-col items-center border-l border-gray-100 py-3',
              weekend && 'bg-slate-50',
            )}
          >
            <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
              {dayName}
            </span>
            <span
              className={cn(
                'mt-1 text-lg font-bold leading-none',
                weekend ? 'text-gray-500' : 'text-gray-800',
              )}
            >
              {day.getDate()}
            </span>
            <span className="mt-0.5 text-[10px] text-gray-400">{date.split(' ')[1]}</span>
          </div>
        );
      })}
    </div>
  );
};
