import type { FC } from "react";
import { useState, useEffect } from "react";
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
  const [displayedMessages, setDisplayedMessages] = useState<MessageType[]>([]);

  useEffect(() => {
    setDisplayedMessages(messages);
  }, [messages]);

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
        style={{
          flex: 1,
          padding: 20,
          overflowY: "scroll",
          background: "#f5f5f5",
          minHeight: 0,
          display: "flex",
          flexDirection: "column-reverse",
        }}
      >
        {[...displayedMessages].reverse().map((message) => (
          <Message
            key={message.id}
            message={message}
            isOwn={message.senderId === currentUserId}
          />
        ))}
        <div />
      </div>
      <SendMessage onSend={onSendMessage} />
    </div>
  );
};
