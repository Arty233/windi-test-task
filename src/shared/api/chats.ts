import type { Chat } from "@/shared/types";

// mock api
export const getChats = async (): Promise<Chat[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return [
    {
      id: "1",
      name: "Alice Johnson",
      unreadCount: 2,
          avatar:
      "https://news.store.rambler.ru/img/d54d8e9be5899efb83b98d22fac01c63?img-format=auto&img-1-resize=height:350,fit:max&img-2-filter=sharpen",
      lastMessage: {
        id: "1",
        chatId: "1",
        text: "Hey! How are you?",
        timestamp: new Date(Date.now() - 3600000),
        senderId: "2",
        senderName: "Alice",
      },
    },
    {
      id: "2",
      name: "Bob Smith",
      unreadCount: 0,
      lastMessage: {
        id: "2",
        chatId: "2",
        text: "See you tomorrow!",
        timestamp: new Date(Date.now() - 7200000),
        senderId: "3",
        senderName: "Bob",
      },
    },
    {
      id: "3",
      name: "Carol Williams",
      unreadCount: 5,
      lastMessage: {
        id: "3",
        chatId: "3",
        text: "Can you send me the files?",
        timestamp: new Date(Date.now() - 10800000),
        senderId: "4",
        senderName: "Carol",
      },
    },
  ];
};
