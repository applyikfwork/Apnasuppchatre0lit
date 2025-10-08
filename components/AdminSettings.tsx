import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, Save, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import { useSettings, useUpdateSetting, useUploadLogo } from '@/lib/hooks/useSettings';
import { useToast } from '@/lib/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

interface AdminSettingsProps {
  onBack: () => void;
}

export default function AdminSettings({ onBack }: AdminSettingsProps) {
  const { data: settings, isLoading } = useSettings();
  const updateSetting = useUpdateSetting();
  const uploadLogo = useUploadLogo();
  const { toast } = useToast();
  const [chatLogoFile, setChatLogoFile] = useState<File | null>(null);
  const [faviconFile, setFaviconFile] = useState<File | null>(null);
  const [chatLogoPreview, setChatLogoPreview] = useState<string | null>(null);
  const [faviconPreview, setFaviconPreview] = useState<string | null>(null);
  const chatLogoInputRef = useRef<HTMLInputElement>(null);
  const faviconInputRef = useRef<HTMLInputElement>(null);

  const handleChatLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({
          title: 'Invalid file type',
          description: 'Please select an image file',
          variant: 'destructive',
        });
        return;
      }
      setChatLogoFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setChatLogoPreview(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleFaviconChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({
          title: 'Invalid file type',
          description: 'Please select an image file',
          variant: 'destructive',
        });
        return;
      }
      setFaviconFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setFaviconPreview(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSaveChatLogo = async () => {
    if (!chatLogoFile) return;

    try {
      const url = await uploadLogo.mutateAsync({ file: chatLogoFile, type: 'chat' });
      await updateSetting.mutateAsync({ key: 'chat_logo_url', value: url });
      toast({
        title: 'Success',
        description: 'Chat logo updated successfully',
      });
      setChatLogoFile(null);
      setChatLogoPreview(null);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to upload chat logo',
        variant: 'destructive',
      });
    }
  };

  const handleSaveFavicon = async () => {
    if (!faviconFile) return;

    try {
      const url = await uploadLogo.mutateAsync({ file: faviconFile, type: 'favicon' });
      await updateSetting.mutateAsync({ key: 'favicon_url', value: url });
      toast({
        title: 'Success',
        description: 'Favicon updated successfully',
      });
      setFaviconFile(null);
      setFaviconPreview(null);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to upload favicon',
        variant: 'destructive',
      });
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen bg-white dark:bg-gray-950 p-8">
        <Skeleton className="h-10 w-48 mb-8" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Button
          onClick={onBack}
          variant="ghost"
          className="mb-6 text-gray-900 dark:text-gray-900"
          data-testid="button-back-to-dashboard"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>

        <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-gray-900">Admin Settings</h1>

        <div className="space-y-6">
          <Card className="bg-white dark:bg-white border-gray-200 dark:border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-gray-900">Chat Logo</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-600">
                This logo appears in the chat interface
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                {(chatLogoPreview || settings?.chat_logo_url) && (
                  <div className="w-32 h-32 border-2 border-gray-300 dark:border-gray-300 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-100 flex items-center justify-center">
                    <img
                      src={chatLogoPreview || settings?.chat_logo_url || ''}
                      alt="Chat Logo"
                      className="max-w-full max-h-full object-contain"
                      data-testid="img-chat-logo-preview"
                    />
                  </div>
                )}
                <div className="flex-1">
                  <Input
                    ref={chatLogoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleChatLogoChange}
                    className="hidden"
                    data-testid="input-chat-logo-file"
                  />
                  <Button
                    onClick={() => chatLogoInputRef.current?.click()}
                    variant="outline"
                    className="mb-2 text-gray-900 dark:text-gray-900 border-gray-300 dark:border-gray-300"
                    data-testid="button-select-chat-logo"
                  >
                    <ImageIcon className="mr-2 h-4 w-4" />
                    Select Image
                  </Button>
                  {chatLogoFile && (
                    <Button
                      onClick={handleSaveChatLogo}
                      disabled={uploadLogo.isPending || updateSetting.isPending}
                      className="ml-2 bg-blue-600 hover:bg-blue-700 text-white"
                      data-testid="button-save-chat-logo"
                    >
                      <Save className="mr-2 h-4 w-4" />
                      {uploadLogo.isPending || updateSetting.isPending ? 'Saving...' : 'Save'}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-white border-gray-200 dark:border-gray-200">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-gray-900">Favicon</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-600">
                This icon appears in the browser tab (recommended size: 32x32px or 64x64px)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                {(faviconPreview || settings?.favicon_url) && (
                  <div className="w-16 h-16 border-2 border-gray-300 dark:border-gray-300 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-100 flex items-center justify-center">
                    <img
                      src={faviconPreview || settings?.favicon_url || ''}
                      alt="Favicon"
                      className="max-w-full max-h-full object-contain"
                      data-testid="img-favicon-preview"
                    />
                  </div>
                )}
                <div className="flex-1">
                  <Input
                    ref={faviconInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFaviconChange}
                    className="hidden"
                    data-testid="input-favicon-file"
                  />
                  <Button
                    onClick={() => faviconInputRef.current?.click()}
                    variant="outline"
                    className="mb-2 text-gray-900 dark:text-gray-900 border-gray-300 dark:border-gray-300"
                    data-testid="button-select-favicon"
                  >
                    <ImageIcon className="mr-2 h-4 w-4" />
                    Select Image
                  </Button>
                  {faviconFile && (
                    <Button
                      onClick={handleSaveFavicon}
                      disabled={uploadLogo.isPending || updateSetting.isPending}
                      className="ml-2 bg-blue-600 hover:bg-blue-700 text-white"
                      data-testid="button-save-favicon"
                    >
                      <Save className="mr-2 h-4 w-4" />
                      {uploadLogo.isPending || updateSetting.isPending ? 'Saving...' : 'Save'}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
