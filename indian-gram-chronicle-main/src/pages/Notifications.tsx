import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import MobileHeader from "@/components/MobileHeader";

const notifications = [
  {
    id: 1,
    type: "like",
    username: "travel_india",
    action: "liked your photo.",
    time: "2h",
    avatar: "",
  },
  {
    id: 2,
    type: "comment",
    username: "mumbai_food",
    action: "commented: Beautiful shot! 🔥",
    time: "5h",
    avatar: "",
  },
  {
    id: 3,
    type: "like",
    username: "art_culture",
    action: "liked your photo.",
    time: "1d",
    avatar: "",
  },
  {
    id: 4,
    type: "comment",
    username: "travel_india",
    action: "commented: Amazing colors! 🎨",
    time: "2d",
    avatar: "",
  },
];

const Notifications = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <MobileHeader />
      
      <div className="lg:ml-64 pb-16 lg:pb-0">
        <main className="container mx-auto px-4 py-6 max-w-2xl">
          <h1 className="text-2xl font-bold mb-6">Notifications</h1>
          
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-smooth"
              >
                <div className="h-12 w-12 rounded-full bg-secondary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-semibold">{notification.username}</span>{" "}
                    <span className="text-muted-foreground">{notification.action}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {notification.time}
                  </p>
                </div>
                {notification.type === "like" && (
                  <div className="h-12 w-12 bg-secondary rounded-md flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </main>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default Notifications;
