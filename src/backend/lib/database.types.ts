export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string | null
          display_name: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email?: string | null
          display_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string | null
          display_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      user_statuses: {
        Row: {
          id: string
          user_id: string
          status_type: 'online' | 'busy' | 'meeting' | 'remote' | 'do_not_disturb' | 'offline'
          custom_message: string | null
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          status_type: 'online' | 'busy' | 'meeting' | 'remote' | 'do_not_disturb' | 'offline'
          custom_message?: string | null
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          status_type?: 'online' | 'busy' | 'meeting' | 'remote' | 'do_not_disturb' | 'offline'
          custom_message?: string | null
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      handle_new_user: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      handle_updated_at: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Profile = Database['public']['Tables']['profiles']['Row']
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert']
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update']

export type UserStatus = Database['public']['Tables']['user_statuses']['Row']
export type UserStatusInsert = Database['public']['Tables']['user_statuses']['Insert']
export type UserStatusUpdate = Database['public']['Tables']['user_statuses']['Update']

export type StatusType = UserStatus['status_type']

export interface StatusWithProfile extends UserStatus {
  profile: Profile
}