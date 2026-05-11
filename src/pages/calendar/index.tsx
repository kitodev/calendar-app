import { useAppointments } from "@/hooks/useAppointments";
import { CalendarTemplate } from "@/components/templates/calendar-template";

export const CalendarPage = () => {
  const { appointments, isLoading, error } = useAppointments();

  return <CalendarTemplate appointments={appointments} isLoading={isLoading} error={error} />;
};
