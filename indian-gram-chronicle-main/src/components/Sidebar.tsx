import { useState } from "react";
import { Home, Search, Compass, MapPin, MessageCircle, Heart, PlusSquare, User, Menu } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import peacockLogo from "@/assets/peacock-logo.png";
import SearchDialog from "./SearchDialog";
import CreatePostDialog from "./CreatePostDialog";
import SettingsPanel from "./SettingsPanel";

const Sidebar = () => {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  
  const isActive = (path: string) => location.pathname === path;
  
  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/search", icon: Search, label: "Search" },
    { path: "/explore", icon: Compass, label: "Explore" },
    { path: "/map", icon: MapPin, label: "Map" },
    { path: "/messages", icon: MessageCircle, label: "Messages" },
    { path: "/notifications", icon: Heart, label: "Notifications" },
    { path: "/create", icon: PlusSquare, label: "Create" },
    { path: "/profile", icon: User, label: "Profile" },
    { path: "/more", icon: Menu, label: "More" },
  ];

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-60 border-r bg-card flex-col">
      {/* Logo */}
      <div className="p-6">
        <Link to="/" className="flex items-center gap-2">
          <img src={peacockLogo} alt="Peacock" className="h-10 w-10" />
          <span className="text-2xl font-semibold text-foreground">Peacock</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3">
        {navItems.map(({ path, icon: Icon, label }) => {
          if (path === "/search") {
            return (
              <button
                key={path}
                onClick={() => setSearchOpen(true)}
                className="w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-smooth hover:bg-muted group"
              >
                <Icon className={`h-6 w-6 ${isActive(path) ? "stroke-[2.5]" : ""}`} />
                <span className={`text-base ${isActive(path) ? "font-semibold" : ""}`}>
                  {label}
                </span>
              </button>
            );
          }
          
          if (path === "/create") {
            return (
              <button
                key={path}
                onClick={() => setCreateOpen(true)}
                className="w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-smooth hover:bg-muted group"
              >
                <Icon className="h-6 w-6" />
                <span className="text-base">{label}</span>
              </button>
            );
          }

          if (path === "/more") {
            return (
              <button
                key={path}
                onClick={() => setSettingsOpen(true)}
                className="w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-smooth hover:bg-muted group"
              >
                <Icon className="h-6 w-6" />
                <span className="text-base">{label}</span>
              </button>
            );
          }
          
          return (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-smooth hover:bg-muted ${
                isActive(path) ? "font-semibold" : ""
              }`}
            >
              <Icon className={`h-6 w-6 ${isActive(path) ? "stroke-[2.5]" : ""}`} />
              <span className="text-base">{label}</span>
            </Link>
          );
        })}
      </nav>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      <CreatePostDialog open={createOpen} onOpenChange={setCreateOpen} />
      <SettingsPanel open={settingsOpen} onOpenChange={setSettingsOpen} />
    </aside>
  );
};

export default Sidebar;
