import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Story {
  id: string;
  username: string;
  avatar: string;
  hasStory: boolean;
}

const stories: Story[] = [
  { id: "1", username: "your_story", avatar: "", hasStory: false },
  { id: "2", username: "priya_sharma", avatar: "", hasStory: true },
  { id: "3", username: "raj_photography", avatar: "", hasStory: true },
  { id: "4", username: "mumbai_food", avatar: "", hasStory: true },
  { id: "5", username: "travel_india", avatar: "", hasStory: true },
  { id: "6", username: "art_culture", avatar: "", hasStory: true },
  { id: "7", username: "tech_updates", avatar: "", hasStory: true },
];

const StoryCircles = () => {
  return (
    <div className="border-b bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide">
          {stories.map((story) => (
            <button
              key={story.id}
              className="flex flex-col items-center gap-1 min-w-[80px] group"
            >
              <div className={`relative ${story.hasStory ? 'p-[2px] gradient-instagram rounded-full' : ''}`}>
                <Avatar className="h-16 w-16 border-2 border-card ring-2 ring-transparent group-hover:ring-accent transition-smooth">
                  <AvatarImage src={story.avatar} alt={story.username} />
                  <AvatarFallback className="bg-gradient-to-br from-gradient-magenta to-gradient-purple text-white">
                    {story.username.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </div>
              <span className="text-xs text-muted-foreground truncate w-full text-center">
                {story.username}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoryCircles;
