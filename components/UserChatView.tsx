import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';
import { useAuth } from '@/lib/contexts/AuthContext';
import { useMessages } from '@/lib/hooks/useMessages';
import { usePresence } from '@/lib/hooks/usePresence';
import { useFileUpload } from '@/lib/hooks/useFileUpload';
import { useSettings } from '@/lib/hooks/useSettings';
import { Skeleton } from '@/components/ui/skeleton';
import logoImage from '@assets/generated_images/Apna_Esport_brand_logo_46660ae5.png';

export default function UserChatView() {
  const { user, profile, signOut } = useAuth();
  const { messages, loading, sendMessage } = useMessages(user?.id, false);
  const { uploadFile, uploading } = useFileUpload();
  const { data: settings } = useSettings();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  usePresence(user?.id);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (content: string, file?: File) => {
    if (!user || !profile) return;

    let filePath = null;
    let fileType = null;

    if (file) {
      const uploadResult = await uploadFile(file, user.id);
      if (!uploadResult) return;
      filePath = uploadResult.path;
      fileType = uploadResult.type;
    }

    await sendMessage(user.id, user.id, 'user', content || null, filePath, fileType);
  };

  const chatLogo = settings?.chat_logo_url || logoImage;

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-white">
      <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-200 bg-white/95 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <img src={chatLogo} alt="Apna Esport" className="h-8 w-auto" data-testid="img-user-logo" />
          <div>
            <h1 className="text-lg font-display font-bold text-gray-900 dark:text-gray-900" data-testid="text-header-title">Support Chat</h1>
            <p className="text-xs text-gray-600 dark:text-gray-600" data-testid="text-user-email">
              {profile?.display_name || profile?.email}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={signOut} className="text-gray-900 dark:text-gray-900" data-testid="button-logout">
          <LogOut className="w-5 h-5" />
        </Button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-gray-50" data-testid="container-messages">
        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-20 w-3/4 bg-gray-200 dark:bg-gray-200" />
            <Skeleton className="h-20 w-3/4 ml-auto bg-gray-200 dark:bg-gray-200" />
            <Skeleton className="h-20 w-3/4 bg-gray-200 dark:bg-gray-200" />
          </div>
        ) : messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center">
            <div>
              <p className="text-gray-600 dark:text-gray-600">No messages yet</p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">Start a conversation with our support team</p>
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
    </div>
  );
}
