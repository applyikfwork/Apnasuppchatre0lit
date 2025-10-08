'use client'

import { useQuery, useMutation } from '@tanstack/react-query';
import { supabase, type Setting } from '@/lib/supabase/client';
import { queryClient } from '@/lib/queryClient';

export function useSettings() {
  return useQuery<Record<string, string | null>>({
    queryKey: ['settings'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('settings')
        .select('*');

      if (error) throw error;

      const settingsMap: Record<string, string | null> = {};
      data?.forEach((setting: Setting) => {
        settingsMap[setting.setting_key] = setting.setting_value;
      });

      return settingsMap;
    },
    staleTime: Infinity,
  });
}

export function useUpdateSetting() {
  return useMutation({
    mutationFn: async ({ key, value }: { key: string; value: string | null }) => {
      const { error } = await supabase
        .from('settings')
        .upsert(
          { 
            setting_key: key, 
            setting_value: value, 
            updated_at: new Date().toISOString() 
          },
          { 
            onConflict: 'setting_key',
            ignoreDuplicates: false 
          }
        );

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings'] });
    },
  });
}

export function useUploadLogo() {
  return useMutation({
    mutationFn: async ({ file, type }: { file: File; type: 'chat' | 'favicon' }) => {
      const fileExt = file.name.split('.').pop();
      const fileName = `${type}-logo-${Date.now()}.${fileExt}`;
      const filePath = `logos/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('chat-uploads')
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from('chat-uploads')
        .getPublicUrl(filePath);

      return urlData.publicUrl;
    },
  });
}
