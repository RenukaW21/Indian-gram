import { useState } from "react";
import { Home, Search, PlusSquare, Heart, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import SearchDialog from "./SearchDialog";
import CreatePostDialog from "./CreatePostDialog";

const BottomNav = () => {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  
  const isActive = (path: string) => location.pathname === path;
  
  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/search", icon: Search, label: "Search" },
    { path: "/create", icon: PlusSquare, label: "Create" },
    { path: "/notifications", icon: Heart, label: "Notifications" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <>
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t bg-card">
        <div className="flex items-center justify-around h-14 px-2">
          {navItems.map(({ path, icon: Icon, label }) => {
            if (path === "/create") {
              return (
                <button
                  key={path}
                  onClick={() => setCreateOpen(true)}
                  className="flex items-center justify-center transition-smooth hover:scale-110 text-muted-foreground"
                  aria-label={label}
                >
                  <Icon className="h-6 w-6" />
                </button>
              );
            }

            if (path === "/search") {
              return (
                <button
                  key={path}
                  onClick={() => setSearchOpen(true)}
                  className={`flex items-center justify-center transition-smooth hover:scale-110 ${
                    searchOpen ? "text-foreground" : "text-muted-foreground"
                  }`}
                  aria-label={label}
                >
                  <Icon className="h-6 w-6" />
                </button>
              );
            }
            
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center justify-center transition-smooth hover:scale-110 ${
                  isActive(path) ? "text-foreground" : "text-muted-foreground"
                }`}
                aria-label={label}
              >
                <Icon className={`h-6 w-6 ${isActive(path) ? "stroke-[2.5]" : ""}`} />
              </Link>
            );
          })}
        </div>
      </nav>
      
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      <CreatePostDialog open={createOpen} onOpenChange={setCreateOpen} />
    </>
  );
};

export default BottomNav;
