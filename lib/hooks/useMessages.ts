'use client'

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import type { Message } from '@/lib/supabase/client';
import { useToast } from '@/lib/hooks/use-toast';

export function useMessages(userId: string | undefined, isAdmin: boolean) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (!userId) return;

    // Fetch initial messages
    const fetchMessages = async () => {
      try {
        const { data, error } = await supabase
          .from('messages')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: true });

        if (error) throw error;
        setMessages(data || []);
      } catch (error: any) {
        console.error('Error fetching messages:', error);
        toast({
          title: 'Error',
          description: error.message,
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();

    // Subscribe to real-time changes
    const channel = supabase
      .channel(`messages:${userId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new as Message]);
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'messages',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          setMessages((prev) =>
            prev.map((msg) => (msg.id === payload.new.id ? (payload.new as Message) : msg))
          );
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, toast]);

  const sendMessage = async (
    senderId: string,
    targetUserId: string,
    sender: 'user' | 'admin',
    content: string | null,
    filePath: string | null = null,
    fileType: string | null = null
  ) => {
    try {
      const { error } = await supabase.from('messages').insert({
        user_id: targetUserId,
        sender,
        content,
        file_path: filePath,
        file_type: fileType,
      });

      if (error) throw error;
    } catch (error: any) {
      console.error('Error sending message:', error);
      toast({
        title: 'Error',
        description: 'Failed to send message',
        variant: 'destructive',
      });
      throw error;
    }
  };

  const markAsSeen = async (messageIds: string[]) => {
    try {
      const { error } = await supabase
        .from('messages')
        .update({ seen: true })
        .in('id', messageIds);

      if (error) throw error;
    } catch (error: any) {
      console.error('Error marking messages as seen:', error);
      toast({
        title: 'Error',
        description: 'Failed to mark messages as seen',
        variant: 'destructive',
      });
    }
  };

  return { messages, loading, sendMessage, markAsSeen };
}
