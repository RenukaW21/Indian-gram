import { Home, Search, PlusSquare, Heart, MessageCircle, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Input } from "@/components/ui/input";
import peacockLogo from "@/assets/peacock-logo.png";

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/messages", icon: MessageCircle, label: "Messages" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 transition-smooth hover:opacity-80">
            <img src={peacockLogo} alt="Peacock" className="h-10 w-10" />
            <span className="text-xl font-bold text-gradient">Peacock</span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="w-full pl-10 bg-secondary border-0 focus-visible:ring-1 focus-visible:ring-accent"
              />
            </div>
          </div>

          {/* Navigation Icons */}
          <div className="flex items-center gap-6">
            {navItems.map(({ path, icon: Icon, label }) => (
              <Link
                key={path}
                to={path}
                className={`transition-smooth hover:scale-110 ${
                  isActive(path) ? "text-foreground" : "text-muted-foreground"
                }`}
                aria-label={label}
              >
                <Icon className="h-6 w-6" />
              </Link>
            ))}
            <button
              className="transition-smooth hover:scale-110 text-muted-foreground hover:text-foreground"
              aria-label="Notifications"
            >
              <Heart className="h-6 w-6" />
            </button>
            <button
              className="gradient-instagram p-[2px] rounded-lg transition-smooth hover:opacity-80"
              aria-label="Create Post"
            >
              <div className="bg-card rounded-md p-1">
                <PlusSquare className="h-5 w-5" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
