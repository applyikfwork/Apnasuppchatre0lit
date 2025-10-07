import { useState } from 'react';
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AuthPage from './components/AuthPage';
import UserChatView from './components/UserChatView';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [user, setUser] = useState<{ email: string; isAdmin: boolean } | null>(null);

  const handleAuth = (email: string, isAdmin: boolean) => {
    setUser({ email, isAdmin });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {!user ? (
          <AuthPage onAuth={handleAuth} />
        ) : user.isAdmin ? (
          <AdminDashboard adminEmail={user.email} onLogout={handleLogout} />
        ) : (
          <UserChatView userEmail={user.email} onLogout={handleLogout} />
        )}
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
