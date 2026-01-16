# docs/DATABASE_SCHEMA.md

Full database schema documentation for User Status System.

## Tables

### profiles
- id: UUID (PK)
- email: VARCHAR(255) UNIQUE NOT NULL
- display_name: VARCHAR(100) NOT NULL
- avatar_url: TEXT
- created_at: TIMESTAMP WITH TIME ZONE DEFAULT now()

### user_statuses
- id: UUID (PK)
- user_id: UUID REFERENCES profiles(id) ON DELETE CASCADE
- status_type: VARCHAR(50) NOT NULL
- custom_message: TEXT
- updated_at: TIMESTAMP WITH TIME ZONE DEFAULT now()

## Indexes
- index_profiles_email on profiles(email)
- index_user_statuses_user_id on user_statuses(user_id)

## RLS Policies
- Enable RLS on both tables with appropriate policies for select/insert/update/delete based on authenticated user.

## Relationships
- profiles 1 --- n user_statuses (via user_id)

