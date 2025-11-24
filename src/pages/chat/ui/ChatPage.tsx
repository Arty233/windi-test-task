import type { FC } from "react";
import { useEffect } from "react";
import { observer } from "mobx-react-lite";
import { ChatList } from "@/widgets/chat-list";
import { Chat } from "@/widgets/chat";
import { chatStore } from "@/shared/store";

export const ChatPage: FC = observer(() => {
  useEffect(() => {
    chatStore.loadChats();
  }, []);

  if (chatStore.loading) {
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
        overflow: "hidden",
      }}
    >
      <ChatList
        chats={chatStore.chats}
        activeChatId={chatStore.activeChatId}
        onChatSelect={(id) => chatStore.setActiveChatId(id)}
      />
      {chatStore.activeChat ? (
        <Chat
          chat={chatStore.activeChat}
          messages={chatStore.activeChatMessages}
          currentUserId={chatStore.currentUserId}
          onSendMessage={(text) => chatStore.sendMessage(text)}
        />
      ) : (
        <div>Select a chat</div>
      )}
    </div>
  );
});
