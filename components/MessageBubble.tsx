import { formatDistanceToNow } from 'date-fns';
import { Check, CheckCheck, FileText, Download } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useFileUpload } from '@/lib/hooks/useFileUpload';

type MessageBubbleProps = {
  sender: 'user' | 'admin';
  content: string | null;
  filePath: string | null;
  fileType: string | null;
  seen: boolean;
  createdAt: string;
};

export default function MessageBubble({
  sender,
  content,
  filePath,
  fileType,
  seen,
  createdAt,
}: MessageBubbleProps) {
  const [signedUrl, setSignedUrl] = useState<string | null>(null);
  const { getSignedUrl } = useFileUpload();
  const isAdmin = sender === 'admin';
  const isImage = fileType?.startsWith('image/');
  const isVideo = fileType?.startsWith('video/');
  const isPdf = fileType === 'application/pdf';

  useEffect(() => {
    if (filePath && (isImage || isVideo || isPdf)) {
      getSignedUrl(filePath).then(setSignedUrl);
    }
  }, [filePath, isImage, isVideo, isPdf]);

  const handleDownload = () => {
    if (signedUrl) {
      window.open(signedUrl, '_blank');
    }
  };

  return (
    <div className={`flex ${isAdmin ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`max-w-[85%] md:max-w-2xl ${isAdmin ? '' : 'ml-auto'}`}>
        <div
          className={`rounded-2xl p-4 shadow-sm ${
            isAdmin
              ? 'bg-muted/50 border border-border rounded-bl-none'
              : 'bg-primary text-primary-foreground rounded-br-none'
          }`}
          data-testid={`message-${sender}`}
        >
          {content && <p className={`break-words ${isAdmin ? 'text-foreground' : ''}`}>{content}</p>}
          
          {filePath && signedUrl && (
            <div className="mt-2">
              {isImage && (
                <img
                  src={signedUrl}
                  alt="Attachment"
                  className="rounded-lg max-h-64 w-auto cursor-pointer hover-elevate"
                  onClick={handleDownload}
                  data-testid="image-attachment"
                />
              )}
              
              {isVideo && (
                <video
                  src={signedUrl}
                  controls
                  className="rounded-lg max-h-64 w-auto"
                  data-testid="video-attachment"
                />
              )}
              
              {isPdf && (
                <div className="flex items-center gap-3 p-3 bg-background/50 rounded-lg">
                  <FileText className="w-8 h-8 text-chart-2" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">Document.pdf</p>
                    <p className="text-xs text-muted-foreground">PDF File</p>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={handleDownload}
                    data-testid="button-download-pdf"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-2 mt-1 px-2">
          <span className="text-xs text-muted-foreground" data-testid="text-timestamp">
            {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
          </span>
          {!isAdmin && (
            <span data-testid="text-seen-status">
              {seen ? (
                <CheckCheck className="w-3 h-3 text-chart-3" />
              ) : (
                <Check className="w-3 h-3 text-muted-foreground" />
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
