import { formatDistanceToNow } from 'date-fns';
import { Check, CheckCheck, FileText, Download } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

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
  const [imageUrl, setImageUrl] = useState(filePath || '');
  const isAdmin = sender === 'admin';
  const isImage = fileType?.startsWith('image/');
  const isVideo = fileType?.startsWith('video/');
  const isPdf = fileType === 'application/pdf';

  return (
    <div className={`flex ${isAdmin ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`max-w-[85%] md:max-w-2xl ${isAdmin ? '' : 'ml-auto'}`}>
        <div
          className={`rounded-2xl p-4 ${
            isAdmin
              ? 'bg-card border-l-2 border-chart-2 rounded-bl-none'
              : 'bg-primary/20 border-l-2 border-primary rounded-br-none'
          }`}
          data-testid={`message-${sender}`}
        >
          {content && <p className="text-foreground break-words">{content}</p>}
          
          {filePath && (
            <div className="mt-2">
              {isImage && imageUrl && (
                <img
                  src={imageUrl}
                  alt="Attachment"
                  className="rounded-lg max-h-64 w-auto cursor-pointer hover-elevate"
                  onClick={() => console.log('Open image:', imageUrl)}
                  data-testid="image-attachment"
                />
              )}
              
              {isVideo && (
                <video
                  src={filePath}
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
                    onClick={() => console.log('Download PDF:', filePath)}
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
