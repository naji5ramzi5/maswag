import { Home, ShoppingCart, Heart, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const navItems = [
    { id: 'home', icon: Home },
    { id: 'cart', icon: ShoppingCart },
    { id: 'favorites', icon: Heart },
    { id: 'profile', icon: User },
  ];

  return (
    <div className="absolute bottom-6 left-0 right-0 px-6 flex justify-center z-50 pointer-events-none">
      <div className="bg-white rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] px-2 py-2 flex items-center justify-between w-full max-w-[300px] pointer-events-auto border border-gray-100">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`p-3.5 rounded-full transition-all duration-300 ${
                isActive 
                  ? 'bg-primary text-white shadow-md shadow-green-900/20 scale-105' 
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
