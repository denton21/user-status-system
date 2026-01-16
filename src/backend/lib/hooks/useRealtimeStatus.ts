'use client';

import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/backend/lib/supabase';
import { UserStatus, StatusWithProfile } from '@/backend/lib/database.types';

export function useRealtimeStatus(userId?: string) {
  const [statuses, setStatuses] = useState<StatusWithProfile[]>([]);
  const [userStatus, setUserStatus] = useState<UserStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStatuses = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      let query = supabase
        .from('user_statuses')
        .select(`
          *,
          profiles (
            id,
            email,
            display_name,
            avatar_url
          )
        `);

      if (userId) {
        query = query.eq('user_id', userId);
      }

      const { data, error } = await query.order('updated_at', { ascending: false });

      if (error) {
        setError(error.message);
        return;
      }

      const statusData = data as StatusWithProfile[];
      setStatuses(statusData);

      if (userId && statusData.length > 0) {
        setUserStatus(statusData[0]);
      } else if (userId) {
        setUserStatus(null);
      }
    } catch (err) {
      setError('Failed to fetch statuses');
    } finally {
      setLoading(false);
    }
  }, [userId]);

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
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const newStatus = payload.new as UserStatus;
            if (userId && newStatus.user_id === userId) {
              setUserStatus(newStatus);
            }
            fetchStatuses();
          } else if (payload.eventType === 'UPDATE') {
            const updatedStatus = payload.new as UserStatus;
            if (userId && updatedStatus.user_id === userId) {
              setUserStatus(updatedStatus);
            }
            fetchStatuses();
          } else if (payload.eventType === 'DELETE') {
            const deletedStatus = payload.old as UserStatus;
            if (userId && deletedStatus.user_id === userId) {
              setUserStatus(null);
            }
            fetchStatuses();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchStatuses, userId]);

  const subscribeToUser = useCallback((targetUserId: string) => {
    const userChannel = supabase
      .channel(`user_status_${targetUserId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'user_statuses',
          filter: `user_id=eq.${targetUserId}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
            setUserStatus(payload.new as UserStatus);
          } else if (payload.eventType === 'DELETE') {
            setUserStatus(null);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(userChannel);
    };
  }, []);

  const unsubscribe = useCallback(() => {
    supabase.removeAllChannels();
  }, []);

  return {
    statuses,
    userStatus,
    loading,
    error,
    refetch: fetchStatuses,
    subscribeToUser,
    unsubscribe,
  };
}