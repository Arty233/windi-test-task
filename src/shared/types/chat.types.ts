export interface Message {
  id: string;
  chatId: string;
  text: string;
  timestamp: Date;
  senderId: string;
  senderName: string;
}

export interface Chat {
  id: string;
  name: string;
  avatar?: string;
  lastMessage?: Message;
  unreadCount: number;
}
