import UserChatView from '../UserChatView';

export default function UserChatViewExample() {
  return (
    <UserChatView
      userEmail="user@example.com"
      onLogout={() => console.log('Logout')}
    />
  );
}
