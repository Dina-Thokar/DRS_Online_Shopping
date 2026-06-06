import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  size?: 'large' | 'small';
}

function formatPrice(price: number): string {
  return '₹' + price.toLocaleString('en-IN');
}

export default function ProductCard({ product, size = 'large' }: ProductCardProps) {
  if (size === 'large') {
    return (
      <div className="border border-gray-200 rounded-lg overflow-hidden bg-white hover:shadow-md transition-shadow duration-200 cursor-pointer group flex flex-col">
        <div className="overflow-hidden bg-gray-50 aspect-[4/3]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-3 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{product.name}</p>
            <p className="text-xs text-gray-500 mt-0.5 truncate">{product.subtitle}</p>
          </div>
          <span className="text-sm font-bold text-gray-900 whitespace-nowrap shrink-0">{formatPrice(product.price)}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white hover:shadow-md transition-shadow duration-200 cursor-pointer group flex flex-col">
      <div className="overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-2.5 flex items-center justify-between gap-1">
        <p className="text-xs font-semibold text-gray-900 truncate">{product.name}</p>
        <span className="text-xs font-bold text-gray-900 whitespace-nowrap shrink-0">{formatPrice(product.price)}</span>
      </div>
    </div>
  );
}
