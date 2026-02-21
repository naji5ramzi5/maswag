import { Heart, ShoppingCart } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  image: string;
  isFavorite: boolean;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-3xl p-3 shadow-[0_2px_16px_rgb(0,0,0,0.04)] border border-gray-100 relative flex flex-col h-full group">
      {/* Discount Badge */}
      {product.discount && (
        <div className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-md z-10">
          {product.discount} خصم
        </div>
      )}
      
      {/* Favorite Button */}
      <button className="absolute top-3 left-3 z-10 p-1.5 bg-white/80 backdrop-blur-md rounded-full text-gray-300 hover:text-red-500 transition-colors shadow-sm">
        <Heart size={18} className={product.isFavorite ? "fill-red-500 text-red-500" : ""} />
      </button>

      {/* Image */}
      <div className="w-full h-32 mb-3 relative rounded-2xl overflow-hidden bg-gray-50/50 flex items-center justify-center p-2">
        <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col px-1">
        <h4 className="font-bold text-gray-900 text-sm mb-1 line-clamp-1">{product.name}</h4>
        <p className="text-[11px] text-gray-500 mb-3 font-medium">{product.subtitle}</p>
        
        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-gray-900 text-sm">${product.price}</span>
              {product.originalPrice && (
                <span className="text-[10px] text-gray-400 line-through font-medium">${product.originalPrice}</span>
              )}
            </div>
          </div>
          <button className="bg-primary text-white p-2 rounded-full shadow-md shadow-green-900/20 hover:bg-green-800 transition-colors active:scale-95">
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
