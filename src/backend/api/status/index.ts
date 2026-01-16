import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/backend/lib/supabase';
import { UserStatus, StatusWithProfile } from '@/backend/lib/database.types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('user_id');

    let query = supabaseAdmin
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
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    const statuses = data as StatusWithProfile[];
    return NextResponse.json({ data: statuses });
  } catch (error) {
    console.error('Error fetching statuses:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { user_id, status_type, custom_message } = body;

    if (!user_id || !status_type) {
      return NextResponse.json(
        { error: 'user_id and status_type are required' },
        { status: 400 }
      );
    }

    const { data, error } = await (supabaseAdmin.from('user_statuses') as any)
      .upsert(
        {
          user_id,
          status_type,
          custom_message: custom_message || null,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: 'user_id',
        }
      )
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ data });
  } catch (error) {
    console.error('Error creating status:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}