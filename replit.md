# Apna Esport Support Chat Platform

## Overview

Apna Esport Support Chat is a real-time customer support platform designed for esports enthusiasts and tournament participants. The application provides a dedicated chat interface where users can connect with support staff for assistance, tournament updates, and community help. The platform features separate views for end users and administrators, with real-time messaging, file sharing capabilities, and user presence tracking.

The application is built as a full-stack TypeScript solution with a React frontend and Express backend, leveraging Supabase for authentication, real-time messaging, and file storage.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (October 8, 2025)

**UI Improvements & Admin Settings**
- Implemented white/light theme as default across all components
- Added admin settings page for logo customization (chat logo and favicon)
- Implemented dynamic favicon support that updates based on admin settings
- Enhanced file upload with progress notifications and better user feedback
- All components now use dynamic logos from database settings
- Added settings table to database schema with RLS policies
- Fixed settings persistence using upsert instead of update

**Deployment Configuration**
- Configured automatic deployment with autoscale for variable traffic
- Build pipeline: npm run build (builds frontend with Vite + backend with esbuild)
- Production server: npm start (runs compiled Express server from dist/)
- Port 5000 exposed on port 80 for web access
- Ready for one-click deployment via Replit Deploy button

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- **React 18** with TypeScript for the UI layer
- **Vite** as the build tool and development server
- **TanStack Query (React Query)** for server state management and data fetching

**UI Component System**
- **Radix UI** primitives for accessible, unstyled components
- **Tailwind CSS** for styling with a custom design system
- **shadcn/ui** component architecture following the "new-york" style preset
- Custom theming with CSS variables for dark-mode-first design

**Design Rationale**: Material Design principles adapted for gaming/esports with dark-first color scheme, high contrast for readability, and clear visual hierarchy. The design uses electric purple (#280 70% 55%) as primary, gold accents for admin indicators, and cyan for online status.

**State Management Pattern**
- Context API for authentication state (`AuthContext`)
- TanStack Query for server state with disabled refetching (stale-time: Infinity)
- Local component state for UI interactions
- Real-time subscriptions through Supabase channels

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript
- HTTP server created via Node's native `createServer`
- Minimal route structure in `server/routes.ts`
- Custom Vite middleware integration for development

**Database Strategy**
- **Supabase** as the primary backend service (authentication, real-time, storage)
- **PostgreSQL** database (via Supabase)
- Row Level Security (RLS) policies for data access control
- Real-time subscriptions for live message updates

**Current Implementation Note**: The codebase includes Drizzle ORM configuration and a basic in-memory storage interface (`MemStorage`), but the active implementation uses Supabase directly through `@supabase/supabase-js`. The Drizzle setup appears to be scaffolding for potential future migration or alternative database support.

**Authentication Flow**
- Supabase Auth handles user registration and login
- Profile creation triggered automatically via database trigger
- JWT-based session management
- Admin flag stored in profiles table for role-based access

### Real-Time Communication

**Messaging System**
- Supabase Realtime for WebSocket-based live updates
- PostgreSQL `messages` table with foreign key to `profiles`
- Channel-based subscriptions filtered by user ID
- Support for text content and file attachments

**Message Schema**
- `user_id`: Links message to conversation
- `sender`: Enum ('user' | 'admin') for role identification
- `content`: Nullable text for message body
- `file_path` and `file_type`: For attachment support
- `seen`: Boolean flag for read receipts
- `created_at`: Timestamp for message ordering

**Presence Tracking**
- Heartbeat mechanism updating `last_online` every 30 seconds
- Visibility change detection for accurate status
- Admin dashboard shows user online status based on recent activity

### File Upload System

**Storage Implementation**
- Supabase Storage with private bucket (`chat-uploads`)
- User-scoped folder structure (`{userId}/{fileName}`)
- Signed URLs for secure file access with expiration
- Client-side validation (50MB limit, restricted file types)

**Supported File Types**
- Images (image/*)
- Videos (video/*)
- PDFs (application/pdf)

**Upload Flow**
1. Client validates file type and size
2. Generates unique filename with timestamp
3. Uploads to Supabase Storage in user-specific path
4. Stores file metadata in message record
5. Retrieves signed URL for display/download

### View Routing Logic

**Conditional Rendering Pattern**
- `AppContent` component determines view based on auth state
- Authentication check: `!user || !profile` → `AuthPage`
- Admin check: `profile.is_admin` → `AdminDashboard`
- Default: `UserChatView`

**Admin Dashboard Features**
- User list with search functionality
- Unread message counts per user
- Click-to-select user conversations
- Persistent user list updates via real-time subscriptions
- Mark messages as seen functionality

**User Chat Features**
- Single conversation thread with support team
- Real-time message updates
- File upload with preview
- Presence indicator for admin availability

## External Dependencies

### Core Services

**Supabase (Primary Backend)**
- **Authentication**: Email/password auth with session management
- **Database**: PostgreSQL with real-time subscriptions
- **Storage**: File storage with signed URL generation
- **Real-time**: WebSocket channels for live updates

**Environment Variables Required**
- `VITE_SUPABASE_URL`: Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Public anon key for client access

### Database Schema

**Tables**
- `profiles`: User metadata (id, email, display_name, last_online, is_admin)
- `messages`: Chat messages with file support

**Security**
- Row Level Security policies on both tables
- Authenticated users can read own profile
- Users can insert/read own messages
- Admins have elevated permissions
- Auto-profile creation trigger on user signup

### Third-Party Libraries

**UI & Styling**
- `@radix-ui/*`: 20+ component primitives
- `tailwindcss`: Utility-first CSS framework
- `class-variance-authority`: Component variant management
- `cmdk`: Command menu component
- `date-fns`: Date formatting utilities

**Data Fetching**
- `@tanstack/react-query`: Server state management
- `@supabase/supabase-js`: Supabase client SDK

**Forms & Validation**
- `react-hook-form`: Form state management
- `@hookform/resolvers`: Form validation resolvers
- `zod`: Schema validation
- `drizzle-zod`: Drizzle schema to Zod conversion

**Database (Configured but not actively used)**
- `drizzle-orm`: TypeScript ORM
- `@neondatabase/serverless`: Neon serverless driver
- `drizzle-kit`: Migration tooling

**Development**
- `@replit/vite-plugin-*`: Replit-specific Vite plugins
- `vite`: Build tool and dev server
- `tsx`: TypeScript execution for Node.js

### Font Dependencies

**Google Fonts**
- **Inter**: Primary UI font (weights: 400, 500, 600, 700)
- **Rajdhani**: Display font for headers and branding (weights: 600, 700)