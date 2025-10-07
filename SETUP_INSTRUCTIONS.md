# Apna Esport Support Chat - Setup Instructions

## ✅ What's Already Done

Your application is now fully configured with:
- ✅ Supabase environment variables set
- ✅ Real-time messaging system
- ✅ File upload with signed URLs
- ✅ Authentication flows
- ✅ Admin dashboard
- ✅ User presence tracking

## 🚀 Quick Setup (5 minutes)

### Step 1: Create Database Tables

1. Open your Supabase Dashboard: https://supabase.com/dashboard
2. Select your project
3. Go to **SQL Editor** (left sidebar)
4. Click **New Query**
5. Copy and paste the entire contents of `supabase-schema.sql`
6. Click **Run** (or press Ctrl+Enter)

This will create:
- `profiles` table (user data and admin flag)
- `messages` table (chat messages)
- Row Level Security (RLS) policies
- Real-time subscriptions
- Automatic profile creation trigger

### Step 2: Create Storage Bucket

1. In Supabase Dashboard, go to **Storage** (left sidebar)
2. Click **New bucket**
3. Name it: `chat-uploads`
4. Set it to **Private**
5. Click **Create bucket**

### Step 3: Add Storage Policies

1. Click on the `chat-uploads` bucket
2. Go to **Policies** tab
3. Click **New Policy** and create these policies:

**Policy 1: User Upload**
- Name: `Users can upload to own folder`
- Policy type: INSERT
- Target roles: authenticated
- Policy definition:
```sql
bucket_id = 'chat-uploads' AND (auth.uid())::text = (storage.foldername(name))[1]
```

**Policy 2: User Read**
- Name: `Users can read own files`
- Policy type: SELECT
- Target roles: authenticated
- Policy definition:
```sql
bucket_id = 'chat-uploads' AND (auth.uid())::text = (storage.foldername(name))[1]
```

**Policy 3: Admin Read All**
- Name: `Admins can read all files`
- Policy type: SELECT
- Target roles: authenticated
- Policy definition:
```sql
bucket_id = 'chat-uploads' AND EXISTS (
  SELECT 1 FROM profiles 
  WHERE profiles.id = auth.uid() AND profiles.is_admin = true
)
```

### Step 4: Set Up Admin Account

1. Sign up in your app using email: `xyzapplywork@gmail.com`
2. The system will automatically set `is_admin = true` for this email

**Alternative:** Run this SQL if needed:
```sql
UPDATE profiles SET is_admin = TRUE WHERE email = 'xyzapplywork@gmail.com';
```

### Step 5: Enable Realtime (Already Configured)

The realtime subscriptions are already enabled in the schema. Just verify:
1. Go to **Database** → **Replication** in Supabase
2. Ensure `messages` and `profiles` tables have replication enabled

## 🎮 How It Works

### For Regular Users:
1. Sign up with email/password
2. Chat with admin support team
3. Send text, images, videos, and PDFs
4. See when messages are read (checkmarks)
5. Real-time message updates

### For Admin (xyzapplywork@gmail.com):
1. See all user conversations
2. View online/offline status
3. Last seen timestamps
4. Mark messages as seen
5. Send files to users
6. Real-time updates for all conversations

## 🔒 Security Features

- **Row Level Security (RLS)**: Users can only see their own data
- **Admin Privileges**: Admin can access all conversations
- **Private Storage**: Files stored in private bucket with signed URLs
- **Authenticated Access**: All operations require authentication
- **Automatic Profile Creation**: Profiles created on signup via trigger

## 🧪 Testing Checklist

- [ ] Sign up as regular user
- [ ] Send text message to admin
- [ ] Upload an image/video/PDF
- [ ] Sign up as admin (`xyzapplywork@gmail.com`)
- [ ] View user conversations
- [ ] Send message as admin
- [ ] Mark messages as seen
- [ ] Check real-time updates (open in 2 browsers)
- [ ] Verify online/offline status

## 🐛 Troubleshooting

### "No users found" in Admin Dashboard
- Make sure at least one regular user has signed up
- Check that RLS policies are enabled

### Files not uploading
- Verify `chat-uploads` bucket exists and is private
- Check storage policies are correctly set
- Ensure user is authenticated

### Messages not appearing in real-time
- Check that realtime is enabled for `messages` table
- Verify websocket connection in browser console
- Check RLS policies allow reading messages

### Admin can't see conversations
- Verify admin email is exactly `xyzapplywork@gmail.com`
- Run: `SELECT * FROM profiles WHERE email = 'xyzapplywork@gmail.com';`
- Ensure `is_admin = true`

## 📝 Database Schema Overview

### profiles
- `id` (UUID): User ID from auth.users
- `email` (TEXT): User email
- `display_name` (TEXT): Display name
- `last_online` (TIMESTAMPTZ): Last activity time
- `is_admin` (BOOLEAN): Admin flag

### messages
- `id` (UUID): Message ID
- `user_id` (UUID): Conversation owner
- `sender` ('user' | 'admin'): Who sent it
- `content` (TEXT): Message text
- `file_path` (TEXT): Storage path
- `file_type` (TEXT): MIME type
- `seen` (BOOLEAN): Read status
- `created_at` (TIMESTAMPTZ): Timestamp

## 🎉 You're All Set!

Your Apna Esport Support Chat is ready to use. The app features:
- Real-time messaging
- File sharing (images, videos, PDFs)
- Admin dashboard
- Online presence tracking
- Secure authentication
- Row-level security

Need help? Check the console for detailed error messages.
