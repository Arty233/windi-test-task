import type { FC } from "react";
import { useRef, useEffect, useState } from "react";
import { List } from "react-window";
import type { Message as MessageType, Chat as ChatType } from "@/shared/types";
import { Message } from "@/entities/message";
import { SendMessage } from "@/features/send-message";

interface ChatProps {
  chat: ChatType;
  messages: MessageType[];
  currentUserId: string;
  onSendMessage: (text: string) => void;
}

export const Chat: FC<ChatProps> = ({
  chat,
  messages,
  currentUserId,
  onSendMessage,
}) => {
  const listRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerHeight, setContainerHeight] = useState(0);

  useEffect(() => {
    if (containerRef.current) {
      setContainerHeight(containerRef.current.clientHeight);
    }
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollToItem(0, "start");
    }
  }, [messages.length]);

  const Row = ({
    index,
    messages,
    style,
  }: {
    messages: MessageType[];
    index?: number;
    style?: React.CSSProperties;
  }) => {
    const reversedMessages = [...messages].reverse();
    const message = reversedMessages[index ? index : 0];
    console.log('STYLE:', style);
    return (
      <div style={{ ...style, padding: "0 20px", height: '20px'}}>
        <Message message={message} isOwn={message.senderId === currentUserId} />
      </div>
    );
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 0,
      }}
    >
      <div
        style={{
          padding: 10,
          borderBottom: "1px solid #ddd",
          background: "white",
          flexShrink: 0,
        }}
      >
        <h2>{chat.name}</h2>
      </div>
      <div
        ref={containerRef}
        style={{
          flex: 1,
          background: "#f5f5f5",
          minHeight: 0,
        }}
      >
        {containerHeight > 0 && (
          <List
            rowHeight={100}
            rowCount={messages.length}
            rowComponent={Row}
            rowProps={{ messages }}
          />
        )}
      </div>
      <SendMessage onSend={onSendMessage} />
    </div>
  );
};
