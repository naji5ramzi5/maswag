import { ChevronRight, Search, SlidersHorizontal } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import { searchCategories, products } from '../data/mockData';
import ProductCard from '../components/ProductCard';

export default function SearchScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="px-5 pt-6 space-y-6 pb-8 bg-white min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-50 transition-colors">
          <ChevronRight size={24} className="text-gray-900" />
        </button>
        <h2 className="text-lg font-bold text-gray-900">البحث</h2>
        <button className="p-2 rounded-full hover:bg-gray-50 transition-colors">
          <Search size={24} className="text-gray-900" />
        </button>
      </div>

      <SearchBar autoFocus />

      {/* Categories List */}
      <div className="space-y-4">
        {searchCategories.map((cat) => (
          <div key={cat.id} className="flex items-center gap-4 py-2 border-b border-gray-50 last:border-0 cursor-pointer hover:bg-gray-50 rounded-lg px-2 transition-colors">
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-xl">
              {cat.icon}
            </div>
            <span className="font-medium text-gray-700">{cat.name}</span>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-3 overflow-x-auto hide-scrollbar pt-2">
        <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full text-sm font-medium text-gray-700 whitespace-nowrap">
          <SlidersHorizontal size={16} />
          تصفية
        </button>
        <button className="px-4 py-2 bg-gray-50 rounded-full text-sm font-medium text-gray-700 whitespace-nowrap">
          العلامة التجارية
        </button>
        <button className="px-4 py-2 bg-gray-50 rounded-full text-sm font-medium text-gray-700 whitespace-nowrap">
          الأكثر شعبية
        </button>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-2 gap-4 pt-2">
        {products.slice(0, 2).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
