# 7-Day Calendar

A React/TypeScript single-page application that displays a weekly calendar (Mon–Sun, 08:00–20:00) with appointments loaded from a simulated API.

## Running the project

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

Other scripts:

| Command           | Description                  |
|-------------------|------------------------------|
| `npm run dev`     | Start development server     |
| `npm run build`   | Production build             |
| `npm run preview` | Preview the production build |
| `npm run lint`    | Run ESLint                   |

## Project structure

```
src/
├── api/
│   └── mockApi.ts                  # Simulated network API + Appointment type
├── components/
│   ├── atoms/
│   │   ├── appointment-chip/       # Appointment title chip displayed in a cell
│   │   └── spinner/                # Loading spinner
│   ├── molecules/
│   │   ├── collapsed-group-row/    # Collapsible row for consecutive empty hours
│   │   ├── day-cell/               # Single grid cell (one day × one hour)
│   │   └── time-label/             # Hour label on the left column (e.g. "09:00")
│   ├── organisms/
│   │   ├── calendar-grid/          # Full grid: groups hours, manages expand state
│   │   ├── calendar-header/        # Sticky day-of-week header row
│   │   └── calendar-hour-row/      # One hour row across all 7 day columns
│   └── templates/
│       └── calendar-template/      # Page shell: handles loading / error states
├── hooks/
│   └── useAppointments.ts          # React Query hook for fetching appointments
├── lib/
│   ├── calendar.ts                 # Pure utilities: week days, hour grouping, etc.
│   └── cn.ts                       # clsx + tailwind-merge helper
└── pages/
    └── calendar/
        └── index.tsx               # Top-level page: wires hook → template
```

Components follow **Atomic Design**: each folder contains a single `index.tsx` (and optionally a co-located `types.ts`).

## Key design decisions & trade-offs

### Empty-hour detection uses `startHour`

An hour slot is considered "occupied" if at least one appointment's `startHour` equals that hour on any day of the week. Multi-hour appointments (e.g. 09:00–11:00) are displayed only in their `startHour` row, with the time range shown inside the chip. This keeps the grid layout simple — no row-spanning — and aligns with the collapsing logic specified in the requirements.

### Collapsing groups consecutive empty hours

`groupHours()` in `src/lib/calendar.ts` walks the 08:00–20:00 range and merges adjacent hours with the same occupied/empty status into groups. This means three consecutive empty hours (e.g. 17:00–20:00) appear as a single collapsible row rather than three separate rows. Expanding any group reveals individual rows; clicking again collapses them.

### Fixed week

The displayed week (2025-04-07 – 2025-04-13) matches the mock data and is hardcoded in `src/lib/calendar.ts`. Adding week navigation would require the API to accept a date range parameter — out of scope for this task.

### State management

Data fetching uses **React Query** (`@tanstack/react-query`) via a `useAppointments` hook. Collapse/expand state lives in the `CalendarGrid` organism with `useState`. No global state library is needed.

### Styling

**Tailwind CSS v4** (via `@tailwindcss/vite` plugin) — zero config file required. `clsx` + `tailwind-merge` are combined in the `cn()` helper for conditional class merging.
