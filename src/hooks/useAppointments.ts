import { useQuery } from '@tanstack/react-query';
import { fetchAppointments, type Appointment } from '@/api/mockApi';

type UseAppointmentsResult = {
  appointments: Appointment[];
  isLoading: boolean;
  error: Error | null;
};

export const useAppointments = (): UseAppointmentsResult => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['appointments'],
    queryFn: fetchAppointments,
  });

  return {
    appointments: data ?? [],
    isLoading,
    error: error as Error | null,
  };
};
