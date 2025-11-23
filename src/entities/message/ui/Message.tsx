import type { FC } from "react";
import type { Message as MessageType } from "@/shared/types";

interface MessageProps {
  message: MessageType;
  isOwn?: boolean;
}

export const Message: FC<MessageProps> = ({ message, isOwn = false }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: isOwn ? "flex-end" : "flex-start",
        marginBottom: 10,
      }}
    >
      <div
        style={{
          padding: 10,
          borderRadius: 8,
          background: isOwn ? "#007bff" : "#f0f0f0",
          color: isOwn ? "white" : "black",
        }}
      >
        {!isOwn && (
          <div style={{ fontSize: 12, fontWeight: "bold" }}>
            {message.senderName}
          </div>
        )}
        <div>{message.text}</div>
      </div>
    </div>
  );
};
