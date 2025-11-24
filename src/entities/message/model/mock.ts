import type { Message } from "@/shared/types";

export const mockMessages: Message[] = Array.from({ length: 10000 }, (_, i) => ({
  id: String(i + 1),
  chatId: "1",
  text: `Message ${i + 1}`,
  timestamp: new Date(Date.now() - i * 100),
  senderId: i % 2 === 0 ? "2" : "1",
  senderName: i % 2 === 0 ? "Alice" : "You",
}));
