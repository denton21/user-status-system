'use client';

import { StatusWithProfile } from '@/lib/database.types';
import { cn, getStatusColor, getStatusEmoji, getStatusLabel, formatRelativeTime } from '@/lib/utils';
import { Card, CardContent, Avatar } from '@/components/ui';
import { Clock } from 'lucide-react';

interface UserStatusCardProps {
  status: StatusWithProfile;
  variant?: 'default' | 'compact';
}

export function UserStatusCard({ status, variant = 'default' }: UserStatusCardProps) {
  const profile = status.profiles;
  const statusColor = getStatusColor(status.status_type);
  const statusEmoji = getStatusEmoji(status.status_type);
  const statusLabel = getStatusLabel(status.status_type);

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
        <div className="relative">
          <Avatar
            src={profile.avatar_url}
            fallback={profile.display_name || profile.email || ''}
            size="sm"
          />
          <div
            className={cn(
              'absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white dark:border-gray-800',
              statusColor
            )}
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
            {profile.display_name || profile.email?.split('@')[0] || 'User'}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
            {statusEmoji} {statusLabel}
          </p>
        </div>
      </div>
    );
  }

  return (
    <Card variant="bordered" className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="p-4">
          <div className="flex items-start gap-4">
            <div className="relative">
              <Avatar
                src={profile.avatar_url}
                fallback={profile.display_name || profile.email || ''}
                size="lg"
              />
              <div
                className={cn(
                  'absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-gray-800',
                  statusColor
                )}
              />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                {profile.display_name || profile.email?.split('@')[0] || 'User'}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                {profile.email}
              </p>
            </div>
          </div>

          <div className="mt-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
            <div className="flex items-center gap-2">
              <span className="text-xl">{statusEmoji}</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {statusLabel}
              </span>
            </div>

            {status.custom_message && (
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 italic">
                "{status.custom_message}"
              </p>
            )}
          </div>
        </div>

        <div className="px-4 py-2 bg-gray-50 dark:bg-gray-800/30 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            <Clock className="h-3 w-3" />
            <span>Updated {formatRelativeTime(status.updated_at)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
