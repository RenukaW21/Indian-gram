import { Heart, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import peacockLogo from "@/assets/peacock-logo.png";

const MobileHeader = () => {
  return (
    <header className="lg:hidden sticky top-0 z-40 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="flex h-14 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={peacockLogo} alt="Peacock" className="h-8 w-8" />
          <span className="text-xl font-bold text-gradient">Peacock</span>
        </Link>

        {/* Action Icons */}
        <div className="flex items-center gap-4">
          <button
            className="transition-smooth hover:scale-110"
            aria-label="Notifications"
          >
            <Heart className="h-6 w-6" />
          </button>
          <Link
            to="/messages"
            className="transition-smooth hover:scale-110"
            aria-label="Messages"
          >
            <MessageCircle className="h-6 w-6" />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default MobileHeader;
