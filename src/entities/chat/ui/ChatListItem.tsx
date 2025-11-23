import type { FC } from "react";
import type { Chat } from "@/shared/types";

interface ChatListItemProps {
  chat: Chat;
  isActive?: boolean;
  onClick: () => void;
}

export const ChatListItem: FC<ChatListItemProps> = ({
  chat,
  isActive,
  onClick,
}) => {
  return (
    <div
      style={{
        padding: 10,
        borderBottom: "1px solid #ddd",
        cursor: "pointer",
        background: isActive ? "#e3f2fd" : "white",
      }}
      onClick={onClick}
    >
      <div style={{ fontWeight: "bold" }}>{chat.name}</div>
      {chat.lastMessage && (
        <div style={{ fontSize: 14, color: "#666" }}>
          {chat.lastMessage.text}
        </div>
      )}
    </div>
  );
};
