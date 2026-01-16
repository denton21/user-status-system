export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type StatusType = 'online' | 'busy' | 'meeting' | 'remote' | 'do_not_disturb' | 'offline';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string | null;
          display_name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          display_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string | null;
          display_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      user_statuses: {
        Row: {
          id: string;
          user_id: string;
          status_type: StatusType;
          custom_message: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          status_type: StatusType;
          custom_message?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          status_type?: StatusType;
          custom_message?: string | null;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

export type Profile = Database['public']['Tables']['profiles']['Row'];
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert'];
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update'];

export type UserStatus = Database['public']['Tables']['user_statuses']['Row'];
export type UserStatusInsert = Database['public']['Tables']['user_statuses']['Insert'];
export type UserStatusUpdate = Database['public']['Tables']['user_statuses']['Update'];

export interface StatusWithProfile extends UserStatus {
  profiles: Profile;
}
