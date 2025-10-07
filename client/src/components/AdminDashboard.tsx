import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LogOut, Search, CheckCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import UserListItem from './UserListItem';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';
import logoImage from '@assets/generated_images/Apna_Esport_brand_logo_46660ae5.png';

type User = {
  id: string;
  name: string;
  email: string;
  lastOnline: string;
  unreadCount: number;
  lastMessage: string;
  isOnline: boolean;
};

type Message = {
  id: string;
  sender: 'user' | 'admin';
  content: string | null;
  filePath: string | null;
  fileType: string | null;
  seen: boolean;
  createdAt: string;
};

type AdminDashboardProps = {
  adminEmail: string;
  onLogout: () => void;
};

export default function AdminDashboard({ adminEmail, onLogout }: AdminDashboardProps) {
  const [users] = useState<User[]>([
    {
      id: '1',
      name: 'Rajesh Kumar',
      email: 'rajesh@example.com',
      lastOnline: new Date().toISOString(),
      unreadCount: 2,
      lastMessage: 'I need help with tournament registration',
      isOnline: true,
    },
    {
      id: '2',
      name: 'Priya Sharma',
      email: 'priya@example.com',
      lastOnline: new Date(Date.now() - 900000).toISOString(),
      unreadCount: 0,
      lastMessage: 'Thank you for the quick response!',
      isOnline: false,
    },
    {
      id: '3',
      name: 'Amit Patel',
      email: 'amit@example.com',
      lastOnline: new Date(Date.now() - 7200000).toISOString(),
      unreadCount: 1,
      lastMessage: 'Can you help me with payment?',
      isOnline: false,
    },
  ]);

  const [selectedUserId, setSelectedUserId] = useState('1');
  const [searchQuery, setSearchQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'user',
      content: 'Hi, I need help with tournament registration',
      filePath: null,
      fileType: null,
      seen: true,
      createdAt: new Date(Date.now() - 600000).toISOString(),
    },
    {
      id: '2',
      sender: 'user',
      content: 'The payment gateway is not working',
      filePath: null,
      fileType: null,
      seen: false,
      createdAt: new Date(Date.now() - 300000).toISOString(),
    },
  ]);

  const selectedUser = users.find((u) => u.id === selectedUserId);
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = (content: string, file?: File) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'admin',
      content: content || (file ? `Sent ${file.name}` : null),
      filePath: file ? URL.createObjectURL(file) : null,
      fileType: file?.type || null,
      seen: false,
      createdAt: new Date().toISOString(),
    };
    
    setMessages([...messages, newMessage]);
    console.log('Admin message sent:', newMessage);
  };

  const markAllSeen = () => {
    setMessages(messages.map((m) => ({ ...m, seen: true })));
    console.log('Marked all messages as seen for user:', selectedUserId);
  };

  return (
    <div className="h-screen flex bg-background">
      <div className="w-80 border-r border-border flex flex-col bg-sidebar">
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-3 mb-4">
            <img src={logoImage} alt="Apna Esport" className="h-8 w-auto" />
            <div className="flex-1">
              <h1 className="text-lg font-display font-bold" data-testid="text-admin-title">Admin Panel</h1>
              <p className="text-xs text-muted-foreground" data-testid="text-admin-email">{adminEmail}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={onLogout} data-testid="button-admin-logout">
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
          {filteredUsers.map((user) => (
            <UserListItem
              key={user.id}
              name={user.name}
              email={user.email}
              lastOnline={user.lastOnline}
              unreadCount={user.unreadCount}
              lastMessage={user.lastMessage}
              isOnline={user.isOnline}
              isSelected={selectedUserId === user.id}
              onClick={() => setSelectedUserId(user.id)}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        {selectedUser && (
          <>
            <header className="flex items-center justify-between p-4 border-b border-border bg-background/95 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div>
                  <h2 className="font-semibold" data-testid="text-selected-user-name">{selectedUser.name}</h2>
                  <p className="text-sm text-muted-foreground" data-testid="text-selected-user-email">
                    {selectedUser.email}
                  </p>
                </div>
                {selectedUser.isOnline && (
                  <Badge variant="outline" className="bg-status-online/20 text-status-online border-status-online" data-testid="badge-user-online">
                    Online
                  </Badge>
                )}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={markAllSeen}
                data-testid="button-mark-seen"
              >
                <CheckCheck className="w-4 h-4 mr-2" />
                Mark Seen
              </Button>
            </header>

            <div className="flex-1 overflow-y-auto p-4" data-testid="container-chat-messages">
              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  sender={message.sender}
                  content={message.content}
                  filePath={message.filePath}
                  fileType={message.fileType}
                  seen={message.seen}
                  createdAt={message.createdAt}
                />
              ))}
            </div>

            <ChatInput onSendMessage={handleSendMessage} />
          </>
        )}
      </div>
    </div>
  );
}
