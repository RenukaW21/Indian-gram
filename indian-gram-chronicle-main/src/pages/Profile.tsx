import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import MobileHeader from "@/components/MobileHeader";
import SettingsPanel from "@/components/SettingsPanel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Settings, Grid3x3, Bookmark, UserPlus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import samplePost1 from "@/assets/sample-post-1.jpg";
import samplePost2 from "@/assets/sample-post-2.jpg";
import samplePost3 from "@/assets/sample-post-3.jpg";
import { useState } from "react";

const Profile = () => {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const userPosts = [samplePost1, samplePost2, samplePost3, samplePost1, samplePost2, samplePost3];

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <MobileHeader />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl lg:ml-64 pb-16 lg:pb-8">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          {/* Avatar */}
          <div className="flex justify-center md:justify-start">
            <div className="p-[3px] gradient-instagram rounded-full">
              <Avatar className="h-32 w-32 md:h-40 md:w-40 ring-4 ring-card">
                <AvatarImage src="" alt="Profile" />
                <AvatarFallback className="bg-gradient-to-br from-gradient-magenta via-gradient-saffron to-gradient-purple text-white text-4xl">
                  P
                </AvatarFallback>
              </Avatar>
            </div>
          </div>

          {/* Profile Info */}
          <div className="flex-1 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <h1 className="text-2xl font-semibold">peacock_user</h1>
              <div className="flex gap-2">
                <Button variant="secondary" className="flex-1 md:flex-initial">
                  Edit Profile
                </Button>
                <Button 
                  variant="secondary" 
                  size="icon"
                  onClick={() => setSettingsOpen(true)}
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-8">
              <div className="text-center md:text-left">
                <span className="font-semibold">42</span>
                <span className="text-muted-foreground ml-1">posts</span>
              </div>
              <button className="text-center md:text-left hover:opacity-70 transition-smooth">
                <span className="font-semibold">1.2K</span>
                <span className="text-muted-foreground ml-1">followers</span>
              </button>
              <button className="text-center md:text-left hover:opacity-70 transition-smooth">
                <span className="font-semibold">892</span>
                <span className="text-muted-foreground ml-1">following</span>
              </button>
            </div>

            {/* Bio */}
            <div className="space-y-1">
              <p className="font-semibold">Peacock User</p>
              <p className="text-sm">
                Photography enthusiast 📸<br />
                Exploring India 🇮🇳✨<br />
                Love food, culture & travel 🌏
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full grid grid-cols-2 mb-6">
            <TabsTrigger value="posts" className="gap-2">
              <Grid3x3 className="h-4 w-4" />
              Posts
            </TabsTrigger>
            <TabsTrigger value="saved" className="gap-2">
              <Bookmark className="h-4 w-4" />
              Saved
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="mt-0">
            <div className="grid grid-cols-3 gap-1 md:gap-4">
              {userPosts.map((post, index) => (
                <button
                  key={index}
                  className="aspect-square overflow-hidden rounded-sm hover:opacity-90 transition-smooth group relative"
                >
                  <img
                    src={post}
                    alt={`Post ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                </button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="saved" className="mt-0">
            <div className="text-center py-12 text-muted-foreground">
              <Bookmark className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No saved posts yet</p>
            </div>
          </TabsContent>
        </Tabs>
      </main>
      
      <BottomNav />
      <SettingsPanel open={settingsOpen} onOpenChange={setSettingsOpen} />
    </div>
  );
};

export default Profile;
