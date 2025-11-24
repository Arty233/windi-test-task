import type { FC } from "react";
import { useState, useEffect } from "react";
import type { Chat, Message } from "@/shared/types";
import { ChatList } from "@/widgets/chat-list";
import { Chat as ChatWidget } from "@/widgets/chat";
import { getChats } from "@/shared/api";
import { mockMessages } from "@/entities/message/model/mock";

export const ChatPage: FC = () => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatId] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [loading, setLoading] = useState(true);
  const currentUserId = "1";

  useEffect(() => {
    const loadChats = async () => {
      try {
        setLoading(true);
        const data = await getChats();
        setChats(data);
        if (data.length > 0) {
          setActiveChatId(data[0].id);
        }
      } catch (error) {
        console.error("Failed to load chats:", error);
      } finally {
        setLoading(false);
      }
    };

    loadChats();
  }, []);

  const activeChat = chats.find((chat) => chat.id === activeChatId);

  const handleSendMessage = (text: string) => {
    if (!activeChatId) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      chatId: activeChatId,
      text,
      timestamp: new Date(),
      senderId: currentUserId,
      senderName: "You",
    };

    setMessages((prev) => [...prev, newMessage]);
  };

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
        }}
      >
        Loading...
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "300px 1fr",
        height: "100vh",
      }}
    >
      <ChatList
        chats={chats}
        activeChatId={activeChatId}
        onChatSelect={setActiveChatId}
      />
      {activeChat ? (
        <ChatWidget
          chat={activeChat}
          messages={messages.filter((msg) => msg.chatId === activeChatId)}
          currentUserId={currentUserId}
          onSendMessage={handleSendMessage}
        />
      ) : (
        <div>Select a chat</div>
      )}
    </div>
  );
};
