'use client'

import { useAuth } from '@/lib/contexts/AuthContext';
import AuthPage from '@/components/AuthPage';
import UserChatView from '@/components/UserChatView';
import AdminDashboard from '@/components/AdminDashboard';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white dark:bg-white">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!user || !profile) {
    return <AuthPage />;
  }

  if (profile.is_admin) {
    return <AdminDashboard />;
  }

  return <UserChatView />;
}
