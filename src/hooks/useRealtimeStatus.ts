'use client';

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase';
import { UserStatus, StatusWithProfile } from '@/lib/database.types';

export function useRealtimeStatus(userId?: string) {
  const [statuses, setStatuses] = useState<StatusWithProfile[]>([]);
  const [userStatus, setUserStatus] = useState<UserStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const fetchStatuses = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('user_statuses')
        .select(`
          *,
          profiles (
            id,
            email,
            display_name,
            avatar_url
          )
        `)
        .order('updated_at', { ascending: false });

      if (error) {
        setError(error.message);
        return;
      }

      const statusData = data as StatusWithProfile[];
      setStatuses(statusData);

      if (userId) {
        const userStatusData = statusData.find(s => s.user_id === userId);
        setUserStatus(userStatusData || null);
      }
    } catch (err) {
      setError('Failed to fetch statuses');
    } finally {
      setLoading(false);
    }
  }, [userId, supabase]);

  useEffect(() => {
    fetchStatuses();

    const channel = supabase
      .channel('user_statuses_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'user_statuses',
        },
        () => {
          fetchStatuses();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchStatuses, supabase]);

  return {
    statuses,
    userStatus,
    loading,
    error,
    refetch: fetchStatuses,
  };
}
