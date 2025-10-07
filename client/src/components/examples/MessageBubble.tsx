import MessageBubble from '../MessageBubble';

export default function MessageBubbleExample() {
  return (
    <div className="p-4 bg-background space-y-4">
      <MessageBubble
        sender="user"
        content="Hey, I need help with my account settings!"
        filePath={null}
        fileType={null}
        seen={true}
        createdAt={new Date(Date.now() - 300000).toISOString()}
      />
      <MessageBubble
        sender="admin"
        content="Hello! I'd be happy to help you with that. What specific issue are you experiencing?"
        filePath={null}
        fileType={null}
        seen={false}
        createdAt={new Date(Date.now() - 120000).toISOString()}
      />
      <MessageBubble
        sender="user"
        content="I uploaded a screenshot of the error"
        filePath="https://picsum.photos/400/300"
        fileType="image/png"
        seen={false}
        createdAt={new Date(Date.now() - 60000).toISOString()}
      />
    </div>
  );
}
