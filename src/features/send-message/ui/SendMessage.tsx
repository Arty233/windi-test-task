import type { FC, FormEvent } from "react";
import { useState } from "react";
import { Input } from "@/shared/ui";
import { Button } from "@/shared/ui";

interface SendMessageProps {
  onSend: (text: string) => void;
}

export const SendMessage: FC<SendMessageProps> = ({ onSend }) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSend(message);
      setMessage("");
    }
  };

  return (
    <form
      style={{
        display: "flex",
        gap: 10,
        padding: 10,
        borderTop: "1px solid #ddd",
      }}
      onSubmit={handleSubmit}
    >
      <Input
        fullWidth
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message..."
      />
      <Button type="submit" disabled={!message.trim()}>
        Send
      </Button>
    </form>
  );
};
