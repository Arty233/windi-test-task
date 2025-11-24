import type { Message } from "@/shared/types";

const chatNames: Record<string, string> = {
  "1": "Alice Johnson",
  "2": "Bob Smith",
  "3": "Carol Williams",
};

const generateMessages = (chatId: string, count: number): Message[] => {
  const otherUserId = String(Number(chatId) + 1);
  const otherUserName = chatNames[chatId] || "User";
  
  return Array.from({ length: count }, (_, i) => ({
    id: `${chatId}-${i + 1}`,
    chatId,
    text: `Message ${i + 1}`,
    timestamp: new Date(Date.now() - (count - i) * 60000),
    senderId: i % 2 === 0 ? otherUserId : "1",
    senderName: i % 2 === 0 ? otherUserName : "You",
  }));
};

export const getMessages = (chatId: string): Message[] => {
  return generateMessages(chatId, 5000);
};

export const mockMessages: Message[] = generateMessages("1", 10000);
