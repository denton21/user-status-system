-- Database schema for User Status System
-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- Profiles table for user information
create table if not exists public.profiles (
  id uuid references auth.users not null primary key,
  email text,
  display_name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- User statuses table
create table if not exists public.user_statuses (
  id uuid default uuid_generate_v4() not null primary key,
  user_id uuid references public.profiles not null,
  status_type text not null check (status_type in ('online', 'busy', 'meeting', 'remote', 'do_not_disturb', 'offline')),
  custom_message text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id)
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.user_statuses enable row level security;

-- RLS policies for profiles
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- RLS policies for user_statuses
create policy "Users can view all statuses" on public.user_statuses
  for select using (true);

create policy "Users can update own status" on public.user_statuses
  for update using (auth.uid() = user_id);

create policy "Users can insert own status" on public.user_statuses
  for insert with check (auth.uid() = user_id);

create policy "Users can delete own status" on public.user_statuses
  for delete using (auth.uid() = user_id);

-- Indexes for better performance
create index if not exists profiles_email_idx on public.profiles(email);
create index if not exists user_statuses_user_id_idx on public.user_statuses(user_id);
create index if not exists user_statuses_status_type_idx on public.user_statuses(status_type);
create index if not exists user_statuses_updated_at_idx on public.user_statuses(updated_at);

-- Functions for automatic timestamp updates
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

-- Triggers for automatic timestamp updates
create trigger handle_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

create trigger handle_user_statuses_updated_at
  before update on public.user_statuses
  for each row execute procedure public.handle_updated_at();

-- Function to create profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, split_part(new.email, '@', 1));
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to create profile on user signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Real-time publication
alter publication supabase_realtime add table public.user_statuses;