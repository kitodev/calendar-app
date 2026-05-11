import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CalendarPage } from "./pages/calendar";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CalendarPage />
  </QueryClientProvider>
);

export default App;
