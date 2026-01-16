'use server';

import { supabase } from '@/backend/lib/supabase';
import { UserStatus, UserStatusInsert, UserStatusUpdate, StatusWithProfile } from '@/backend/lib/database.types';

export async function createStatus(
  userId: string,
  statusType: UserStatus['status_type'],
  customMessage?: string | null
): Promise<{ data: UserStatus | null; error: string | null }> {
  try {
    const { data, error } = await supabase
      .from('user_statuses')
      .upsert(
        {
          user_id: userId,
          status_type: statusType,
          custom_message: customMessage || null,
        } as any,
        {
          onConflict: 'user_id',
        }
      )
      .select()
      .single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error('Error creating status:', error);
    return { data: null, error: 'Failed to create status' };
  }
}

export async function getStatus(
  userId: string
): Promise<{ data: UserStatus | null; error: string | null }> {
  try {
    const { data, error } = await supabase
      .from('user_statuses')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error('Error fetching status:', error);
    return { data: null, error: 'Failed to fetch status' };
  }
}

export async function getAllStatuses(): Promise<{
  data: StatusWithProfile[] | null;
  error: string | null;
}> {
  try {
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
      return { data: null, error: error.message };
    }

    return { data: data as StatusWithProfile[], error: null };
  } catch (error) {
    console.error('Error fetching all statuses:', error);
    return { data: null, error: 'Failed to fetch statuses' };
  }
}

export async function updateStatus(
  statusId: string,
  updates: UserStatusUpdate
): Promise<{ data: UserStatus | null; error: string | null }> {
  try {
    const { data, error } = await (supabase.from('user_statuses') as any)
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', statusId)
      .select()
      .single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error) {
    console.error('Error updating status:', error);
    return { data: null, error: 'Failed to update status' };
  }
}

export async function deleteStatus(
  statusId: string
): Promise<{ error: string | null }> {
  try {
    const { error } = await supabase
      .from('user_statuses')
      .delete()
      .eq('id', statusId);

    if (error) {
      return { error: error.message };
    }

    return { error: null };
  } catch (error) {
    console.error('Error deleting status:', error);
    return { error: 'Failed to delete status' };
  }
}

export async function updateOwnStatus(
  userId: string,
  statusType: UserStatus['status_type'],
  customMessage?: string | null
): Promise<{ data: UserStatus | null; error: string | null }> {
  return createStatus(userId, statusType, customMessage);
}