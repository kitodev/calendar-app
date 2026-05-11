import { ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { formatHour } from '@/lib/calendar';

type Props = {
  startHour: number;
  endHour: number;
  isExpanded: boolean;
  onToggle: () => void;
};

export const CollapsedGroupRow = ({ startHour, endHour, isExpanded, onToggle }: Props) => {
  const duration = endHour - startHour;
  const Icon = isExpanded ? ChevronDown : ChevronRight;

  return (
    <div
      className={cn(
        'flex items-center border-b border-gray-100 py-1.5',
        isExpanded ? 'bg-gray-100' : 'bg-gray-50',
      )}
    >
      <div className="flex w-20 shrink-0 justify-end pr-3">
        <span className="font-mono text-xs text-gray-400">
          {formatHour(startHour)}
        </span>
      </div>
      <div className="flex flex-1 items-center gap-2 border-l border-gray-100 px-3">
        <div className="flex-1 border-t border-dashed border-gray-300" />
        <span className="whitespace-nowrap text-xs text-gray-400">
          {duration} empty {duration === 1 ? 'hour' : 'hours'}
          {' '}({formatHour(startHour)}–{formatHour(endHour)})
        </span>
        <button
          type="button"
          onClick={onToggle}
          className="flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium text-gray-500 hover:bg-gray-200 hover:text-gray-700 transition-colors"
          aria-label={isExpanded ? 'Collapse empty hours' : 'Expand empty hours'}
        >
          <Icon size={12} />
          {isExpanded ? 'Collapse' : 'Expand'}
        </button>
      </div>
    </div>
  );
};
