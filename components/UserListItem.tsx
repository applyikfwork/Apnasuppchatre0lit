import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';

type UserListItemProps = {
  name: string;
  email: string;
  lastOnline: string;
  unreadCount: number;
  lastMessage: string;
  isOnline: boolean;
  isSelected: boolean;
  onClick: () => void;
};

export default function UserListItem({
  name,
  email,
  lastOnline,
  unreadCount,
  lastMessage,
  isOnline,
  isSelected,
  onClick,
}: UserListItemProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className={`p-4 rounded-lg cursor-pointer transition-colors hover-elevate active-elevate-2 ${
        isSelected ? 'bg-sidebar-accent' : ''
      }`}
      onClick={onClick}
      data-testid={`user-item-${email}`}
    >
      <div className="flex items-start gap-3">
        <div className="relative">
          <Avatar className="w-10 h-10">
            <AvatarFallback className="bg-primary/20 text-primary font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          {isOnline && (
            <span
              className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-status-online rounded-full ring-2 ring-background"
              data-testid="indicator-online"
            />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <p className="font-semibold text-foreground truncate" data-testid="text-username">
              {name}
            </p>
            {unreadCount > 0 && (
              <Badge
                variant="secondary"
                className="bg-chart-2 text-chart-2-foreground shrink-0"
                data-testid="badge-unread-count"
              >
                {unreadCount}
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground truncate mb-1" data-testid="text-last-message">
            {lastMessage}
          </p>
          <p className="text-xs text-muted-foreground" data-testid="text-last-online">
            {isOnline
              ? 'Online now'
              : `Last seen ${formatDistanceToNow(new Date(lastOnline), { addSuffix: true })}`}
          </p>
        </div>
      </div>
    </div>
  );
}
