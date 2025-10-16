import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface PostCardProps {
  id: string;
  username: string;
  avatar: string;
  image: string;
  likes: number;
  caption: string;
  timeAgo: string;
  location?: string;
}

const PostCard = ({ username, avatar, image, likes, caption, timeAgo, location }: PostCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <article className="bg-card border rounded-lg overflow-hidden animate-fade-in">
      {/* Post Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 ring-2 ring-gradient-magenta">
            <AvatarImage src={avatar} alt={username} />
            <AvatarFallback className="bg-gradient-to-br from-gradient-orange to-gradient-saffron text-white">
              {username.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-semibold text-sm">{username}</span>
            {location && (
              <span className="text-xs text-muted-foreground">{location}</span>
            )}
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </div>

      {/* Post Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={`Post by ${username}`}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          onDoubleClick={handleLike}
        />
      </div>

      {/* Post Actions */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              className="transition-smooth hover:scale-110"
              aria-label="Like"
            >
              <Heart
                className={`h-6 w-6 ${isLiked ? 'fill-primary text-primary' : 'text-foreground'}`}
              />
            </button>
            <button
              className="transition-smooth hover:scale-110"
              aria-label="Comment"
            >
              <MessageCircle className="h-6 w-6" />
            </button>
            <button
              className="transition-smooth hover:scale-110"
              aria-label="Share"
            >
              <Send className="h-6 w-6" />
            </button>
          </div>
          <button
            onClick={() => setIsSaved(!isSaved)}
            className="transition-smooth hover:scale-110"
            aria-label="Save"
          >
            <Bookmark
              className={`h-6 w-6 ${isSaved ? 'fill-foreground' : ''}`}
            />
          </button>
        </div>

        {/* Likes Count */}
        <div className="font-semibold text-sm">
          {likeCount.toLocaleString()} likes
        </div>

        {/* Caption */}
        <div className="text-sm">
          <span className="font-semibold mr-2">{username}</span>
          <span className="text-foreground">{caption}</span>
        </div>

        {/* Time */}
        <div className="text-xs text-muted-foreground">{timeAgo}</div>
      </div>
    </article>
  );
};

export default PostCard;
