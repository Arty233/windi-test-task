import { makeAutoObservable, runInAction } from "mobx";
import type { Chat, Message } from "@/shared/types";
import { getChats } from "@/shared/api";
import { mockMessages } from "@/entities/message/model/mock";

class ChatStore {
  chats: Chat[] = [];
  messages: Message[] = [];
  activeChatId: string = "";
  loading: boolean = false;
  currentUserId: string = "1";

  constructor() {
    makeAutoObservable(this);
  }

  async loadChats() {
    this.loading = true;
    try {
      const data = await getChats();
      runInAction(() => {
        this.chats = data;
        this.messages = mockMessages;
        if (data.length > 0) {
          this.activeChatId = data[0].id;
        }
        this.loading = false;
      });
    } catch (error) {
      runInAction(() => {
        this.loading = false;
      });
      console.error("Failed to load chats:", error);
    }
  }

  setActiveChatId(chatId: string) {
    this.activeChatId = chatId;
  }

  sendMessage(text: string) {
    if (!this.activeChatId) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      chatId: this.activeChatId,
      text,
      timestamp: new Date(),
      senderId: this.currentUserId,
      senderName: "You",
    };

    this.messages.push(newMessage);
  }

  get activeChat() {
    return this.chats.find((chat) => chat.id === this.activeChatId);
  }

  get activeChatMessages() {
    return this.messages.filter((msg) => msg.chatId === this.activeChatId);
  }
}

export const chatStore = new ChatStore();
