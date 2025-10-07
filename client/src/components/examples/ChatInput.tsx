import ChatInput from '../ChatInput';

export default function ChatInputExample() {
  return (
    <div className="h-32 bg-background">
      <ChatInput onSendMessage={(content, file) => console.log('Send:', content, file)} />
    </div>
  );
}
