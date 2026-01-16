'use client';

import { StatusType } from '@/lib/database.types';
import { cn, getStatusColor, getStatusEmoji, getStatusLabel } from '@/lib/utils';
import { Check } from 'lucide-react';

interface StatusOption {
  type: StatusType;
  emoji: string;
  label: string;
  color: string;
}

const STATUS_OPTIONS: StatusOption[] = [
  { type: 'online', emoji: '🟢', label: 'Online', color: 'bg-green-500' },
  { type: 'busy', emoji: '🔴', label: 'Busy', color: 'bg-red-500' },
  { type: 'meeting', emoji: '🟡', label: 'In a Meeting', color: 'bg-yellow-500' },
  { type: 'remote', emoji: '🔵', label: 'Remote', color: 'bg-blue-500' },
  { type: 'do_not_disturb', emoji: '⛔', label: 'Do Not Disturb', color: 'bg-red-700' },
  { type: 'offline', emoji: '⚫', label: 'Offline', color: 'bg-gray-400' },
];

interface StatusSelectorProps {
  selectedStatus: StatusType | null;
  onStatusChange: (status: StatusType) => void;
  disabled?: boolean;
}

export function StatusSelector({
  selectedStatus,
  onStatusChange,
  disabled = false,
}: StatusSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {STATUS_OPTIONS.map((option) => {
        const isSelected = selectedStatus === option.type;

        return (
          <button
            key={option.type}
            type="button"
            onClick={() => onStatusChange(option.type)}
            disabled={disabled}
            className={cn(
              'relative flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200',
              'hover:border-primary-300 hover:bg-gray-50 dark:hover:bg-gray-800',
              'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              isSelected
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
            )}
          >
            <div className="flex items-center gap-3 flex-1">
              <div
                className={cn(
                  'w-4 h-4 rounded-full',
                  option.color
                )}
              />
              <span className="text-lg">{option.emoji}</span>
              <span className="font-medium text-gray-900 dark:text-white text-sm">
                {option.label}
              </span>
            </div>

            {isSelected && (
              <div className="absolute top-2 right-2">
                <Check className="h-4 w-4 text-primary-600" />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

export { STATUS_OPTIONS };
