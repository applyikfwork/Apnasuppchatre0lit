'use client'

import { useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';

export function usePresence(userId: string | undefined) {
  useEffect(() => {
    if (!userId) return;

    // Update last_online immediately
    const updatePresence = async () => {
      await supabase
        .from('profiles')
        .update({ last_online: new Date().toISOString() })
        .eq('id', userId);
    };

    updatePresence();

    // Set up heartbeat every 30 seconds
    const interval = setInterval(updatePresence, 30000);

    // Update on page visibility change
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        updatePresence();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [userId]);
}
