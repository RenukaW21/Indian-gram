import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import MobileHeader from "@/components/MobileHeader";
import StoryCircles from "@/components/StoryCircles";
import PostCard from "@/components/PostCard";
import ChatPanel from "@/components/ChatPanel";
import samplePost1 from "@/assets/sample-post-1.jpg";
import samplePost2 from "@/assets/sample-post-2.jpg";
import samplePost3 from "@/assets/sample-post-3.jpg";

const posts = [
  {
    id: "1",
    username: "travel_india",
    avatar: "",
    image: samplePost1,
    likes: 1234,
    caption: "The beauty of Taj Mahal never gets old! 🕌✨ #TajMahal #India #Travel",
    timeAgo: "2 hours ago",
    location: "Agra, India",
  },
  {
    id: "2",
    username: "mumbai_food",
    avatar: "",
    image: samplePost2,
    likes: 856,
    caption: "Street food heaven! Can't get enough of these flavors 🌶️🍛 #IndianFood #StreetFood",
    timeAgo: "5 hours ago",
    location: "Mumbai, India",
  },
  {
    id: "3",
    username: "art_culture",
    avatar: "",
    image: samplePost3,
    likes: 2341,
    caption: "Traditional rangoli art for the festival season! 🎨💫 #Rangoli #IndianArt #Festival",
    timeAgo: "1 day ago",
    location: "Jaipur, India",
  },
];

const Index = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        if (!session && !loading) {
          navigate("/auth");
        }
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
      if (!session) {
        navigate("/auth");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate, loading]);

  if (loading || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <MobileHeader />
      
      <div className="flex lg:ml-64">
        {/* Main Content */}
        <div className="flex-1 pb-16 lg:pb-0">
          <StoryCircles />
          
          <main className="container mx-auto px-4 py-6 max-w-2xl">
            <div className="space-y-6">
              {posts.map((post) => (
                <PostCard key={post.id} {...post} />
              ))}
            </div>
          </main>
        </div>

        {/* Chat Panel - Desktop Only */}
        <aside className="hidden xl:block w-96">
          <ChatPanel />
        </aside>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default Index;
