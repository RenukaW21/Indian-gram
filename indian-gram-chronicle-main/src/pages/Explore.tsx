import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import samplePost1 from "@/assets/sample-post-1.jpg";
import samplePost2 from "@/assets/sample-post-2.jpg";
import samplePost3 from "@/assets/sample-post-3.jpg";

const exploreImages = [
  { id: 1, image: samplePost1, likes: 1234 },
  { id: 2, image: samplePost2, likes: 856 },
  { id: 3, image: samplePost3, likes: 2341 },
  { id: 4, image: samplePost1, likes: 543 },
  { id: 5, image: samplePost2, likes: 1876 },
  { id: 6, image: samplePost3, likes: 932 },
  { id: 7, image: samplePost1, likes: 1564 },
  { id: 8, image: samplePost2, likes: 2109 },
  { id: 9, image: samplePost3, likes: 745 },
];

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      <div className="lg:ml-64 pb-16 lg:pb-0">
        {/* Mobile Search Header */}
        <div className="lg:hidden sticky top-0 z-40 bg-card border-b">
          <div className="px-4 py-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-secondary border-0"
              />
            </div>
          </div>
        </div>

        {/* Desktop Header */}
        <div className="hidden lg:block border-b">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold">Explore</h1>
          </div>
        </div>
        
        <main className="container mx-auto px-0 lg:px-4 py-0 lg:py-6">
          <div className="grid grid-cols-3 gap-1 md:gap-2">
            {exploreImages.map((item) => (
              <div
                key={item.id}
                className="relative aspect-square overflow-hidden bg-secondary group cursor-pointer"
              >
                <img
                  src={item.image}
                  alt="Explore post"
                  className="h-full w-full object-cover transition-smooth group-hover:opacity-75"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth bg-black/30">
                  <span className="text-white font-semibold">
                    ❤️ {item.likes}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default Explore;
