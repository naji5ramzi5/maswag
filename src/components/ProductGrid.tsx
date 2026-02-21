import ProductCard from './ProductCard';
import { products } from '../data/mockData';

export default function ProductGrid({ title }: { title: string }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4 px-1">
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
        <button className="text-sm text-primary font-bold hover:underline">عرض الكل</button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
