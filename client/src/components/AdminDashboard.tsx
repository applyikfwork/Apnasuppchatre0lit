import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LogOut, Search, CheckCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import UserListItem from './UserListItem';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';
import { useAuth } from '@/contexts/AuthContext';
import { useMessages } from '@/hooks/useMessages';
import { useFileUpload } from '@/hooks/useFileUpload';
import { supabase } from '@/lib/supabase';
import type { Profile } from '@/lib/supabase';
import logoImage from '@assets/generated_images/Apna_Esport_brand_logo_46660ae5.png';

export default function AdminDashboard() {
  const { user, profile, signOut } = useAuth();
  const [users, setUsers] = useState<Profile[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingUsers, setLoadingUsers] = useState(true);
  const { messages, loading: loadingMessages, sendMessage, markAsSeen } = useMessages(selectedUserId || undefined, true);
  const { uploadFile, uploading } = useFileUpload();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchUsers();

    // Subscribe to profile changes
    const channel = supabase
      .channel('profiles-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'profiles',
        },
        () => {
          fetchUsers();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('is_admin', false)
        .order('last_online', { ascending: false });

      if (error) throw error;
      setUsers(data || []);

      if (data && data.length > 0 && !selectedUserId) {
        setSelectedUserId(data[0].id);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoadingUsers(false);
    }
  };

  const selectedUser = users.find((u) => u.id === selectedUserId);
  const filteredUsers = users.filter(
    (user) =>
      user.display_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = async (content: string, file?: File) => {
    if (!user || !selectedUserId) return;

    let filePath = null;
    let fileType = null;

    if (file) {
      const uploadResult = await uploadFile(file, selectedUserId);
      if (!uploadResult) return;
      filePath = uploadResult.path;
      fileType = uploadResult.type;
    }

    await sendMessage(user.id, selectedUserId, 'admin', content || null, filePath, fileType);
  };

  const handleMarkAllSeen = async () => {
    const unseenIds = messages.filter((m) => !m.seen && m.sender === 'user').map((m) => m.id);
    if (unseenIds.length > 0) {
      await markAsSeen(unseenIds);
    }
  };

  const getUnreadCount = (userId: string): number => {
    // This would be fetched from a separate query in production
    return 0;
  };

  const getLastMessage = (userId: string): string => {
    // This would be fetched from a separate query in production
    return 'Click to view conversation';
  };

  const isUserOnline = (lastOnline: string): boolean => {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    return new Date(lastOnline) > fiveMinutesAgo;
  };

  return (
    <div className="h-screen flex bg-background">
      <div className="w-80 border-r border-border flex flex-col bg-sidebar">
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-3 mb-4">
            <img src={logoImage} alt="Apna Esport" className="h-8 w-auto" />
            <div className="flex-1">
              <h1 className="text-lg font-display font-bold" data-testid="text-admin-title">Admin Panel</h1>
              <p className="text-xs text-muted-foreground" data-testid="text-admin-email">{profile?.email}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={signOut} data-testid="button-admin-logout">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              data-testid="input-search-users"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2" data-testid="container-user-list">
          {loadingUsers ? (
            <div className="space-y-2">
              <Skeleton className="h-20" />
              <Skeleton className="h-20" />
              <Skeleton className="h-20" />
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No users found</p>
            </div>
          ) : (
            filteredUsers.map((user) => (
              <UserListItem
                key={user.id}
                name={user.display_name}
                email={user.email}
                lastOnline={user.last_online}
                unreadCount={getUnreadCount(user.id)}
                lastMessage={getLastMessage(user.id)}
                isOnline={isUserOnline(user.last_online)}
                isSelected={selectedUserId === user.id}
                onClick={() => setSelectedUserId(user.id)}
              />
            ))
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        {selectedUser ? (
          <>
            <header className="flex items-center justify-between p-4 border-b border-border bg-background/95 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div>
                  <h2 className="font-semibold" data-testid="text-selected-user-name">{selectedUser.display_name}</h2>
                  <p className="text-sm text-muted-foreground" data-testid="text-selected-user-email">
                    {selectedUser.email}
                  </p>
                </div>
                {isUserOnline(selectedUser.last_online) && (
                  <Badge variant="outline" className="bg-status-online/20 text-status-online border-status-online" data-testid="badge-user-online">
                    Online
                  </Badge>
                )}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleMarkAllSeen}
                data-testid="button-mark-seen"
              >
                <CheckCheck className="w-4 h-4 mr-2" />
                Mark Seen
              </Button>
            </header>

            <div className="flex-1 overflow-y-auto p-4" data-testid="container-chat-messages">
              {loadingMessages ? (
                <div className="space-y-4">
                  <Skeleton className="h-20 w-3/4" />
                  <Skeleton className="h-20 w-3/4 ml-auto" />
                  <Skeleton className="h-20 w-3/4" />
                </div>
              ) : messages.length === 0 ? (
                <div className="flex items-center justify-center h-full text-center">
                  <div>
                    <p className="text-muted-foreground">No messages yet</p>
                    <p className="text-sm text-muted-foreground mt-2">Start the conversation</p>
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((message) => (
                    <MessageBubble
                      key={message.id}
                      sender={message.sender}
                      content={message.content}
                      filePath={message.file_path}
                      fileType={message.file_type}
                      seen={message.seen}
                      createdAt={message.created_at}
                    />
                  ))}
                  <div ref={messagesEndRef} />
                </>
              )}
            </div>

            <ChatInput onSendMessage={handleSendMessage} disabled={uploading} />
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-center">
            <div>
              <p className="text-muted-foreground">Select a user to start chatting</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
