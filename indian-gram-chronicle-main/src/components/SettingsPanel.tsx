import { LogOut, User, Lock, Bell, Moon, HelpCircle, Settings, Activity, Bookmark, AlertCircle, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useState, useEffect } from "react";

interface SettingsPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SettingsPanel = ({ open, onOpenChange }: SettingsPanelProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setIsDarkMode(isDark);
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        title: "Error signing out",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Signed out successfully",
      });
      navigate("/auth");
    }
  };

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.classList.toggle('dark', newMode);
    toast({
      title: `${newMode ? 'Dark' : 'Light'} mode enabled`,
    });
  };

  const menuItems = [
    { icon: Settings, label: "Settings", action: () => toast({ title: "Settings coming soon" }) },
    { icon: Activity, label: "Your activity", action: () => toast({ title: "Activity coming soon" }) },
    { icon: Bookmark, label: "Saved", action: () => navigate("/profile") },
    { icon: Moon, label: "Switch appearance", action: toggleDarkMode, rightElement: <Sun className="h-4 w-4" /> },
    { icon: AlertCircle, label: "Report a problem", action: () => toast({ title: "Report coming soon" }) },
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side="left" 
        className="w-[280px] sm:w-[320px] p-0 bg-card border-border"
      >
        <SheetHeader className="p-4 pb-2">
          <SheetTitle className="text-left text-lg">Settings</SheetTitle>
        </SheetHeader>
        
        <div className="flex flex-col">
          {menuItems.map((item, index) => (
            <button
              key={item.label}
              onClick={item.action}
              className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-smooth text-left w-full"
            >
              <item.icon className="h-5 w-5 text-foreground" />
              <span className="text-foreground text-sm flex-1">{item.label}</span>
              {item.rightElement}
            </button>
          ))}
          
          <Separator className="my-2" />
          
          <button
            onClick={() => toast({ title: "Switch accounts coming soon" })}
            className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-smooth text-left w-full"
          >
            <span className="text-foreground text-sm">Switch accounts</span>
          </button>
          
          <Separator className="my-2" />
          
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-smooth text-left w-full"
          >
            <span className="text-foreground text-sm">Log out</span>
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default SettingsPanel;
