import type { Message } from "@/shared/types";

const generateMessages = (chatId: string, count: number): Message[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: `${chatId}-${i + 1}`,
    chatId,
    text: `Message ${i + 1}`,
    timestamp: new Date(Date.now() - (count - i) * 60000),
    senderId: i % 2 === 0 ? "2" : "1",
    senderName: i % 2 === 0 ? "Alice" : "You",
  }));
};

export const getMessages = (chatId: string): Message[] => {
  return generateMessages(chatId, 5000);
};

export const mockMessages: Message[] = generateMessages("1", 10000);
