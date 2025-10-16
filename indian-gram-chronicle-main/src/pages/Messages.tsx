import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import MobileHeader from "@/components/MobileHeader";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, MoreHorizontal, Phone, Video, Info } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from "react";

interface Chat {
  id: string;
  username: string;
  avatar: string;
  lastMessage: string;
  timeAgo: string;
  unread: boolean;
}

const chats: Chat[] = [
  {
    id: "1",
    username: "priya_sharma",
    avatar: "",
    lastMessage: "That photo is amazing! 🤩",
    timeAgo: "2m",
    unread: true,
  },
  {
    id: "2",
    username: "raj_photography",
    avatar: "",
    lastMessage: "Thanks for the follow!",
    timeAgo: "1h",
    unread: false,
  },
  {
    id: "3",
    username: "mumbai_food",
    avatar: "",
    lastMessage: "Check out this recipe",
    timeAgo: "3h",
    unread: true,
  },
  {
    id: "4",
    username: "travel_india",
    avatar: "",
    lastMessage: "Where was this taken?",
    timeAgo: "5h",
    unread: false,
  },
];

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState<string | null>("1");
  const selectedChatData = chats.find(c => c.id === selectedChat);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <MobileHeader />
      
      <div className="flex h-[calc(100vh-3.5rem)] lg:h-screen lg:ml-64 pb-14 lg:pb-0">
        {/* Chat List */}
        <aside className="w-80 border-r bg-card flex flex-col">
          <div className="p-4 border-b">
            <h2 className="font-semibold text-lg mb-3">Messages</h2>
            <Input
              placeholder="Search messages..."
              className="bg-secondary border-0"
            />
          </div>
          
          <ScrollArea className="flex-1">
            <div className="divide-y">
              {chats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => setSelectedChat(chat.id)}
                  className={`w-full p-4 transition-smooth flex items-center gap-3 text-left ${
                    selectedChat === chat.id ? 'bg-secondary' : 'hover:bg-secondary/50'
                  }`}
                >
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={chat.avatar} alt={chat.username} />
                      <AvatarFallback className="bg-gradient-to-br from-gradient-purple to-gradient-magenta text-white">
                        {chat.username.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    {chat.unread && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 bg-primary rounded-full ring-2 ring-card" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-sm ${chat.unread ? 'font-semibold' : 'font-normal'}`}>
                        {chat.username}
                      </span>
                      <span className="text-xs text-muted-foreground">{chat.timeAgo}</span>
                    </div>
                    <p className={`text-sm truncate ${chat.unread ? 'font-medium' : 'text-muted-foreground'}`}>
                      {chat.lastMessage}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </aside>

        {/* Chat Window */}
        <main className="flex-1 flex flex-col">
          {selectedChatData ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b flex items-center justify-between bg-card">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={selectedChatData.avatar} alt={selectedChatData.username} />
                    <AvatarFallback className="bg-gradient-to-br from-gradient-orange to-gradient-saffron text-white">
                      {selectedChatData.username.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-semibold">{selectedChatData.username}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Phone className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Video className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Info className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4 max-w-3xl mx-auto">
                  {/* Sample messages */}
                  <div className="flex justify-end">
                    <div className="bg-accent text-accent-foreground rounded-2xl rounded-tr-sm px-4 py-2 max-w-md">
                      Hey! How are you doing?
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-secondary rounded-2xl rounded-tl-sm px-4 py-2 max-w-md">
                      {selectedChatData.lastMessage}
                    </div>
                  </div>
                </div>
              </ScrollArea>

              {/* Message Input */}
              <div className="p-4 border-t bg-card">
                <div className="flex items-center gap-2 max-w-3xl mx-auto">
                  <Input
                    placeholder="Message..."
                    className="flex-1 bg-secondary border-0 rounded-full"
                  />
                  <Button size="icon" className="bg-primary hover:bg-primary/90 rounded-full">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <p className="text-xl mb-2">Your Messages</p>
                <p className="text-sm">Select a conversation to start chatting</p>
              </div>
            </div>
          )}
        </main>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default Messages;
