import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, MoreHorizontal } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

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
];

const ChatPanel = () => {
  return (
    <div className="h-[calc(100vh-4rem)] border-l bg-card flex flex-col">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-lg">Messages</h2>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Chat List */}
      <ScrollArea className="flex-1">
        <div className="divide-y">
          {chats.map((chat) => (
            <button
              key={chat.id}
              className="w-full p-4 hover:bg-secondary transition-smooth flex items-center gap-3 text-left"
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

      {/* Message Input */}
      <div className="p-4 border-t">
        <div className="flex items-center gap-2">
          <Input
            placeholder="Message..."
            className="flex-1 bg-secondary border-0"
          />
          <Button size="icon" className="bg-primary hover:bg-primary/90">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatPanel;
