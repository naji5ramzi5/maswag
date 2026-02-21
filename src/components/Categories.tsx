import { categories } from '../data/mockData';

export default function Categories() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4 px-1">
        <h3 className="text-lg font-bold text-gray-900">تسوق حسب التصنيف</h3>
        <button className="text-sm text-primary font-bold hover:underline">عرض الكل</button>
      </div>
      <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2 px-1">
        {categories.map((category) => (
          <button key={category.id} className="flex flex-col items-center gap-3 min-w-[72px] group">
            <div className={`w-16 h-16 rounded-full ${category.color} flex items-center justify-center text-2xl shadow-sm group-hover:scale-105 transition-transform`}>
              {category.icon}
            </div>
            <span className="text-xs font-bold text-gray-700">{category.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
