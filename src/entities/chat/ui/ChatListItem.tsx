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
        display: "flex",
        gap: 10,
        padding: 10,
        borderBottom: "1px solid #ddd",
        cursor: "pointer",
        background: isActive ? "#e3f2fd" : "white",
      }}
      onClick={onClick}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          background: "#007bff",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 18,
          fontWeight: "bold",
          flexShrink: 0,
        }}
      >
        {chat.avatar ? (
          <img
            src={chat.avatar}
            alt={chat.name.charAt(0).toUpperCase()}
            // onError={(e) => (e.currentTarget.a = )}
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              objectFit: "cover",
              
            }}
          />
        ) : (
          chat.name.charAt(0).toUpperCase()
        )}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: "bold" }}>{chat.name}</div>
        {chat.lastMessage && (
          <div
            style={{
              fontSize: 14,
              color: "#666",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {chat.lastMessage.text}
          </div>
        )}
      </div>
    </div>
  );
};
