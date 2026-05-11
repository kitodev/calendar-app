import { useState } from "react";
import { groupHours } from "@/lib/calendar";
import { CalendarHeader } from "@/components/organisms/calendar-header";
import { CalendarHourRow } from "@/components/organisms/calendar-hour-row";
import { CollapsedGroupRow } from "@/components/molecules/collapsed-group-row";
import type { Appointment } from "@/api/mockApi";
import type { RowItem } from "./types";

type Props = {
  appointments: Appointment[];
};

export const CalendarGrid = ({ appointments }: Props) => {
  const [expandedGroups, setExpandedGroups] = useState<Set<number>>(new Set());

  const toggleGroup = (startHour: number) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(startHour)) {
        next.delete(startHour);
      } else {
        next.add(startHour);
      }
      return next;
    });
  };

  const hourGroups = groupHours(appointments);

  const rows: RowItem[] = hourGroups.flatMap((group) => {
    if (!group.isEmpty) {
      return Array.from(
        { length: group.endHour - group.startHour },
        (_, i): RowItem => ({ type: "hour", hour: group.startHour + i, isEmpty: false }),
      );
    }

    const isExpanded = expandedGroups.has(group.startHour);
    const items: RowItem[] = [{ type: "collapsedGroup", group, isExpanded }];

    if (isExpanded) {
      items.push(
        ...Array.from(
          { length: group.endHour - group.startHour },
          (_, i): RowItem => ({ type: "hour", hour: group.startHour + i, isEmpty: true }),
        ),
      );
    }

    return items;
  });

  return (
    <div className="overflow-x-auto">
      <div className="min-w-160">
        <CalendarHeader />
        <div>
          {rows.map((row) => {
            if (row.type === "hour") {
              return (
                <CalendarHourRow
                  key={`hour-${row.hour}`}
                  hour={row.hour}
                  appointments={appointments}
                  isEmpty={row.isEmpty}
                />
              );
            }

            return (
              <CollapsedGroupRow
                key={`collapsed-${row.group.startHour}`}
                startHour={row.group.startHour}
                endHour={row.group.endHour}
                isExpanded={row.isExpanded}
                onToggle={() => toggleGroup(row.group.startHour)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
