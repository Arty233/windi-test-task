import type { Message } from "@/shared/types";

export const mockMessages: Message[] = [
  {
    id: "1",
    chatId: "1",
    text: "Hey! How are you?",
    timestamp: new Date(Date.now() - 3600000),
    senderId: "2",
    senderName: "Alice",
  },
  {
    id: "2",
    chatId: "1",
    text: "I'm good, thanks! Working on a new project.",
    timestamp: new Date(Date.now() - 3000000),
    senderId: "1",
    senderName: "You",
  },
];
