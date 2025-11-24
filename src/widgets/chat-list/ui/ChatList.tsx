import type { FC } from "react";
import type { Chat } from "@/shared/types";
import { ChatListItem } from "@/entities/chat";

interface ChatListProps {
  chats: Chat[];
  activeChatId?: string;
  onChatSelect: (chatId: string) => void;
}

export const ChatList: FC<ChatListProps> = ({
  chats,
  activeChatId,
  onChatSelect,
}) => {
  return (
    <div
      style={{
        height: "100%",
        borderRight: "1px solid #ddd",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ padding: 10, borderBottom: "1px solid #ddd" }}>
        <h2>Messages</h2>
      </div>
      <div style={{ flex: 1, overflowY: "auto", minHeight: 0 }}>
        {chats.map((chat) => (
          <ChatListItem
            key={chat.id}
            chat={chat}
            isActive={chat.id === activeChatId}
            onClick={() => onChatSelect(chat.id)}
          />
        ))}
      </div>
    </div>
  );
};
