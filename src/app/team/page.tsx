'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useRealtimeStatus } from '@/hooks/useRealtimeStatus';
import { TeamGrid } from '@/components/team';
import { Sidebar } from '@/components/layout';
import { Card, CardContent } from '@/components/ui';
import { Users, Wifi, RefreshCw } from 'lucide-react';

export default function TeamPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { statuses, loading, error, refetch } = useRealtimeStatus();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <RefreshCw className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  if (!user) return null;

  // Count statuses
  const onlineCount = statuses.filter(s => s.status_type === 'online').length;
  const busyCount = statuses.filter(s => ['busy', 'meeting', 'do_not_disturb'].includes(s.status_type)).length;
  const remoteCount = statuses.filter(s => s.status_type === 'remote').length;

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Team Status
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                See what everyone on your team is up to
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
              <Wifi className="h-4 w-4 animate-pulse" />
              <span>Live updates</span>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <Card variant="bordered">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                    <div className="w-4 h-4 bg-green-500 rounded-full" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {onlineCount}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Available
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card variant="bordered">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
                    <div className="w-4 h-4 bg-red-500 rounded-full" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {busyCount}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Busy
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card variant="bordered">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                    <div className="w-4 h-4 bg-blue-500 rounded-full" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {remoteCount}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Remote
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Team Grid */}
          <Card variant="bordered">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-gray-500" />
                <h2 className="font-semibold text-gray-900 dark:text-white">
                  Team Members
                </h2>
                <span className="text-sm text-gray-500">({statuses.length})</span>
              </div>

              <button
                onClick={() => refetch()}
                className="p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:hover:text-white dark:hover:bg-gray-800 transition-colors"
                title="Refresh"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>

            <CardContent className="p-6">
              <TeamGrid statuses={statuses} loading={loading} error={error} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
