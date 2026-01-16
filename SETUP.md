# SETUP.md

Supabase Configuration Guide

1. Create a new Supabase project in the [Supabase Console](https://app.supabase.io).
2. Initialize your database with the schema (see docs/DATABASE_SCHEMA.md).
3. Enable RLS (Row Level Security) on relevant tables and create policies for read/write as needed.
4. Create a service role key (for server-side actions) and note the URL/anon keys.
5. In your local environment, copy `.env.example` to `.env` and populate:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (keep secret)
6. Run migrations locally if you have a migrations setup; otherwise, apply SQL directly in Supabase SQL editor.
7. Start app with `npm run dev` and ensure environment variables are loaded.
