import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getStatusColor(statusType: string): string {
  const colors: Record<string, string> = {
    online: 'bg-green-500',
    busy: 'bg-red-500',
    meeting: 'bg-yellow-500',
    remote: 'bg-blue-500',
    do_not_disturb: 'bg-red-700',
    offline: 'bg-gray-400',
  };
  return colors[statusType] || colors.offline;
}

export function getStatusEmoji(statusType: string): string {
  const emojis: Record<string, string> = {
    online: '🟢',
    busy: '🔴',
    meeting: '🟡',
    remote: '🔵',
    do_not_disturb: '⛔',
    offline: '⚫',
  };
  return emojis[statusType] || emojis.offline;
}

export function getStatusLabel(statusType: string): string {
  const labels: Record<string, string> = {
    online: 'Online',
    busy: 'Busy',
    meeting: 'In a Meeting',
    remote: 'Remote',
    do_not_disturb: 'Do Not Disturb',
    offline: 'Offline',
  };
  return labels[statusType] || 'Unknown';
}

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return 'just now';
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes}m ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours}h ago`;
  } else {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days}d ago`;
  }
}
