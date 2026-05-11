import { Spinner } from '@/components/atoms/spinner';
import { CalendarGrid } from '@/components/organisms/calendar-grid';
import type { Appointment } from '@/api/mockApi';

type Props = {
  appointments: Appointment[];
  isLoading: boolean;
  error: Error | null;
};

export const CalendarTemplate = ({ appointments, isLoading, error }: Props) => (
  <div className="min-h-screen bg-gray-50 p-4 md:p-8">
    <div className="mx-auto max-w-6xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Weekly Calendar</h1>
        <p className="mt-1 text-sm text-gray-500">7 Apr – 13 Apr 2025</p>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {isLoading && (
          <div className="flex flex-col items-center justify-center gap-3 py-24">
            <Spinner />
            <p className="text-sm text-gray-500">Loading appointments…</p>
          </div>
        )}

        {error && !isLoading && (
          <div className="flex flex-col items-center justify-center gap-2 py-24">
            <p className="font-semibold text-red-600">Failed to load appointments</p>
            <p className="text-sm text-red-400">{error.message}</p>
          </div>
        )}

        {!isLoading && !error && <CalendarGrid appointments={appointments} />}
      </div>
    </div>
  </div>
);
