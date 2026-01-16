# User Status System

A real-time team status tracking application built with Next.js 14, Supabase, and Tailwind CSS.

## Features

- **Real-time Status Updates** - Status changes are instantly visible to all team members
- **Preset Statuses** - Quick selection from common statuses:
  - 🟢 Online
  - 🔴 Busy
  - 🟡 In a Meeting
  - 🔵 Remote
  - ⛔ Do Not Disturb
- **Custom Messages** - Add context like "Lunch until 2 PM"
- **Team View** - See all team members' statuses in a beautiful card layout
- **Authentication** - Secure email/password and Google OAuth login
- **Dark Mode** - Toggle between light and dark themes
- **Responsive Design** - Works on desktop, tablet, and mobile

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS
- **Backend/DB**: Supabase (PostgreSQL with real-time subscriptions)
- **Authentication**: Supabase Auth (Email + Google OAuth)
- **Icons**: Lucide React

## Project Structure

```
user-status-system/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── auth/callback/      # OAuth callback handler
│   │   ├── dashboard/          # User status management
│   │   ├── login/              # Login page
│   │   ├── signup/             # Signup page
│   │   ├── team/               # Team status view
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Landing page
│   ├── components/
│   │   ├── auth/               # Authentication components
│   │   ├── layout/             # Layout components (Navbar, Sidebar)
│   │   ├── status/             # Status-related components
│   │   ├── team/               # Team view components
│   │   └── ui/                 # Reusable UI components
│   ├── contexts/               # React contexts (AuthContext)
│   ├── hooks/                  # Custom React hooks
│   └── lib/                    # Utility functions and configs
├── docs/                       # Documentation
├── tests/                      # Test files
└── src/backend/                # Backend-specific files (schema, actions)
```

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm, pnpm, or yarn
- A Supabase account

### Installation

1. **Clone and install dependencies:**
   ```bash
   cd D:\user-status-system
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

3. **Set up the database:**
   - Go to your Supabase project dashboard
   - Navigate to SQL Editor
   - Run the SQL from `src/backend/database/schema.sql`

4. **Enable Google OAuth (optional):**
   - In Supabase Dashboard → Authentication → Providers
   - Enable Google and add your OAuth credentials

5. **Start the development server:**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)**

## Database Schema

### Tables

**profiles**
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key (references auth.users) |
| email | text | User's email |
| display_name | text | Display name |
| avatar_url | text | Profile picture URL |
| created_at | timestamp | Creation timestamp |
| updated_at | timestamp | Last update timestamp |

**user_statuses**
| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| user_id | uuid | Foreign key to profiles |
| status_type | text | Status enum (online, busy, meeting, remote, do_not_disturb, offline) |
| custom_message | text | Optional custom message |
| updated_at | timestamp | Last update timestamp |

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
npm run test     # Run tests
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT
