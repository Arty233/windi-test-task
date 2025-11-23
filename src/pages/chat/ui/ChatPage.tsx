import type { FC } from "react";
import { useState } from "react";
import type { Chat, Message } from "@/shared/types";
import { ChatList } from "@/widgets/chat-list";
import { Chat as ChatWidget } from "@/widgets/chat";
import { mockChats } from "@/entities/chat/model/mock";
import { mockMessages } from "@/entities/message/model/mock";

export const ChatPage: FC = () => {
  const [chats] = useState<Chat[]>(mockChats);
  const [activeChatId, setActiveChatId] = useState<string>(mockChats[0]?.id);
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const currentUserId = "1";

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
