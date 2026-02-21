import { MapPin, Bell, ShoppingCart, ChevronDown } from 'lucide-react';

export default function Header() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-red-50 p-2.5 rounded-full">
          <MapPin className="text-red-500" size={22} />
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-gray-500 font-medium">التوصيل إلى</span>
          <div className="flex items-center gap-1 cursor-pointer">
            <span className="text-sm font-bold text-gray-900">المنزل، الرياض</span>
            <ChevronDown size={16} className="text-gray-900" />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="p-2.5 rounded-full border border-gray-200 relative hover:bg-gray-50 transition-colors">
          <Bell size={20} className="text-gray-700" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2.5 rounded-full border border-gray-200 relative hover:bg-gray-50 transition-colors">
          <ShoppingCart size={20} className="text-gray-700" />
          <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
            2
          </span>
        </button>
      </div>
    </div>
  );
}
