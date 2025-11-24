import { makeAutoObservable, runInAction } from "mobx";
import type { Chat, Message } from "@/shared/types";
import { getChats } from "@/shared/api";
import { getMessages } from "@/entities/message/model/mock";

class ChatStore {
  chats: Chat[] = [];
  messages: Message[] = [];
  activeChatId: string = "";
  loading: boolean = false;
  currentUserId: string = "1";
  private autoMessageInterval: number | null = null;

  constructor() {
    makeAutoObservable(this);
    this.startAutoMessages();
  }

  startAutoMessages() {
    if (this.autoMessageInterval) {
      clearInterval(this.autoMessageInterval);
    }
    this.autoMessageInterval = setInterval(() => {
      if (this.activeChatId && this.activeChat) {
        const chatNames: Record<string, { id: string; name: string }> = {
          "1": { id: "2", name: "Alice Johnson" },
          "2": { id: "3", name: "Bob Smith" },
          "3": { id: "4", name: "Carol Williams" },
        };
        
        const sender = chatNames[this.activeChatId] || { id: "2", name: "User" };
        
        const newMessage: Message = {
          id: Date.now().toString(),
          chatId: this.activeChatId,
          text: `Incoming message at ${new Date().toLocaleTimeString()}`,
          timestamp: new Date(),
          senderId: sender.id,
          senderName: sender.name,
        };
        this.messages.push(newMessage);
      }
    }, 5000);
  }

  stopAutoMessages() {
    if (this.autoMessageInterval) {
      clearInterval(this.autoMessageInterval);
      this.autoMessageInterval = null;
    }
  }

  async loadChats() {
    this.loading = true;
    try {
      const data = await getChats();
      runInAction(() => {
        this.chats = data;
        if (data.length > 0) {
          this.activeChatId = data[0].id;
          this.loadMessages(data[0].id);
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

  loadMessages(chatId: string) {
    const chatMessages = getMessages(chatId);
    const existingMessages = this.messages.filter((m) => m.chatId !== chatId);
    this.messages = [...existingMessages, ...chatMessages];
  }

  setActiveChatId(chatId: string) {
    this.activeChatId = chatId;
    if (!this.messages.some((m) => m.chatId === chatId)) {
      this.loadMessages(chatId);
    }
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
