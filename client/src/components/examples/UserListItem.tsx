import { useState } from 'react';
import UserListItem from '../UserListItem';

export default function UserListItemExample() {
  const [selected, setSelected] = useState('user1');

  return (
    <div className="p-4 bg-sidebar space-y-2 w-80">
      <UserListItem
        name="John Doe"
        email="user1"
        lastOnline={new Date().toISOString()}
        unreadCount={3}
        lastMessage="Thanks for the help!"
        isOnline={true}
        isSelected={selected === 'user1'}
        onClick={() => setSelected('user1')}
      />
      <UserListItem
        name="Jane Smith"
        email="user2"
        lastOnline={new Date(Date.now() - 3600000).toISOString()}
        unreadCount={0}
        lastMessage="Got it, will try that"
        isOnline={false}
        isSelected={selected === 'user2'}
        onClick={() => setSelected('user2')}
      />
    </div>
  );
}
