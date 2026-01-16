'use client';

import { StatusWithProfile } from '@/lib/database.types';
import { UserStatusCard } from '@/components/status';
import { Users, Loader2 } from 'lucide-react';

interface TeamGridProps {
  statuses: StatusWithProfile[];
  loading?: boolean;
  error?: string | null;
}

export function TeamGrid({ statuses, loading = false, error = null }: TeamGridProps) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500 mb-4" />
        <p className="text-gray-500 dark:text-gray-400">Loading team statuses...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      </div>
    );
  }

  if (statuses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
          <Users className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">
          No team members yet
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-center max-w-sm">
          When team members update their status, they'll appear here in real-time.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {statuses.map((status) => (
        <UserStatusCard key={status.id} status={status} />
      ))}
    </div>
  );
}
