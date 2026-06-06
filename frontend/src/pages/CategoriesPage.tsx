import { Laptop, Smartphone, Headphones, Camera, Watch, Gamepad2, Speaker, HardDrive, Monitor, Keyboard } from 'lucide-react';
import { allProducts } from '../data';
import ProductCard from '../components/ProductCard';

const categories = [
  { name: 'Laptops', icon: Laptop, count: 48, color: 'bg-blue-50 text-blue-600' },
  { name: 'Smartphones', icon: Smartphone, count: 72, color: 'bg-green-50 text-green-600' },
  { name: 'Audio', icon: Headphones, count: 36, color: 'bg-amber-50 text-amber-600' },
  { name: 'Cameras', icon: Camera, count: 24, color: 'bg-red-50 text-red-600' },
  { name: 'Wearables', icon: Watch, count: 19, color: 'bg-teal-50 text-teal-600' },
  { name: 'Gaming', icon: Gamepad2, count: 55, color: 'bg-orange-50 text-orange-600' },
  { name: 'Speakers', icon: Speaker, count: 31, color: 'bg-sky-50 text-sky-600' },
  { name: 'Storage', icon: HardDrive, count: 28, color: 'bg-gray-50 text-gray-600' },
  { name: 'Monitors', icon: Monitor, count: 22, color: 'bg-blue-50 text-blue-700' },
  { name: 'Keyboards', icon: Keyboard, count: 41, color: 'bg-yellow-50 text-yellow-700' },
];

export default function CategoriesPage() {
  return (
    <main className="max-w-screen-xl mx-auto px-4 py-8 flex flex-col gap-10">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Categories</h1>
        <p className="text-sm text-gray-500">Browse all product categories</p>
      </div>

      <section>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categories.map(cat => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.name}
                className="flex flex-col items-center gap-3 p-5 border border-gray-200 rounded-xl bg-white hover:shadow-md hover:border-blue-200 transition-all duration-200 group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cat.color} group-hover:scale-110 transition-transform duration-200`}>
                  <Icon size={22} />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-800">{cat.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{cat.count} items</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-5">All Products</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {allProducts.map(product => (
            <ProductCard key={product.id} product={product} size="large" />
          ))}
        </div>
      </section>
    </main>
  );
}
