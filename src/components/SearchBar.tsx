import { Search } from 'lucide-react';

interface SearchBarProps {
  placeholder?: string;
  autoFocus?: boolean;
}

export default function SearchBar({ placeholder = "ابحث عن الخضروات الطازجة...", autoFocus = false }: SearchBarProps) {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
        <Search size={20} className="text-gray-400" />
      </div>
      <input
        type="text"
        placeholder={placeholder}
        autoFocus={autoFocus}
        className="w-full bg-gray-50 border border-gray-100 text-gray-900 text-sm rounded-2xl focus:ring-primary focus:border-primary block pr-12 pl-4 py-4 outline-none transition-all"
      />
    </div>
  );
}
