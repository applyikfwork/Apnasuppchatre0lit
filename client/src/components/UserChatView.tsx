import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';
import logoImage from '@assets/generated_images/Apna_Esport_brand_logo_46660ae5.png';

type Message = {
  id: string;
  sender: 'user' | 'admin';
  content: string | null;
  filePath: string | null;
  fileType: string | null;
  seen: boolean;
  createdAt: string;
};

type UserChatViewProps = {
  userEmail: string;
  onLogout: () => void;
};

export default function UserChatView({ userEmail, onLogout }: UserChatViewProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'admin',
      content: 'Welcome to Apna Esport Support! How can we help you today?',
      filePath: null,
      fileType: null,
      seen: false,
      createdAt: new Date(Date.now() - 300000).toISOString(),
    },
  ]);

  const handleSendMessage = (content: string, file?: File) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content: content || (file ? `Sent ${file.name}` : null),
      filePath: file ? URL.createObjectURL(file) : null,
      fileType: file?.type || null,
      seen: false,
      createdAt: new Date().toISOString(),
    };
    
    setMessages([...messages, newMessage]);
    console.log('Message sent:', newMessage);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Heartbeat: updating last_online');
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="flex items-center justify-between p-4 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <img src={logoImage} alt="Apna Esport" className="h-8 w-auto" />
          <div>
            <h1 className="text-lg font-display font-bold" data-testid="text-header-title">Support Chat</h1>
            <p className="text-xs text-muted-foreground" data-testid="text-user-email">{userEmail}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onLogout} data-testid="button-logout">
          <LogOut className="w-5 h-5" />
        </Button>
      </header>

      <div className="flex-1 overflow-y-auto p-4" data-testid="container-messages">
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
    </div>
  );
}
