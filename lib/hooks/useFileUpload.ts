'use client'

import { useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { useToast } from '@/lib/hooks/use-toast';

export function useFileUpload() {
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const uploadFile = async (file: File, userId: string): Promise<{ path: string; type: string } | null> => {
    try {
      setUploading(true);

      // Show uploading toast
      toast({
        title: 'Uploading file...',
        description: `Uploading ${file.name}`,
      });

      // Validate file size (50MB limit)
      if (file.size > 50 * 1024 * 1024) {
        throw new Error('File size must be less than 50MB');
      }

      // Validate file type
      const allowedTypes = ['image/', 'video/', 'application/pdf'];
      if (!allowedTypes.some(type => file.type.startsWith(type))) {
        throw new Error('File type not allowed. Please upload images, videos, or PDFs.');
      }

      // Generate unique file path
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `${userId}/${fileName}`;

      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('chat-uploads')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) throw uploadError;

      // Show success toast
      toast({
        title: 'Upload successful',
        description: 'File uploaded successfully',
      });

      return {
        path: filePath,
        type: file.type,
      };
    } catch (error: any) {
      console.error('Upload error:', error);
      toast({
        title: 'Upload failed',
        description: error.message,
        variant: 'destructive',
      });
      return null;
    } finally {
      setUploading(false);
    }
  };

  const getSignedUrl = async (path: string): Promise<string | null> => {
    try {
      const { data, error } = await supabase.storage
        .from('chat-uploads')
        .createSignedUrl(path, 3600); // 1 hour expiry

      if (error) throw error;
      return data.signedUrl;
    } catch (error: any) {
      console.error('Error getting signed URL:', error);
      return null;
    }
  };

  return { uploadFile, getSignedUrl, uploading };
}
