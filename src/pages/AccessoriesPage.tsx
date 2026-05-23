import { allProducts } from '../data';
import ProductCard from '../components/ProductCard';
import ProductSlider from '../components/ProductSlider';

const accessoryProducts = allProducts.filter(p => p.category === 'accessories');
const featuredAccessories = [...accessoryProducts, ...allProducts.slice(0, 3)];

const deals = [
  { label: 'Up to 30% off', desc: 'Audio & Headphones', bg: 'bg-blue-600' },
  { label: 'Buy 2 Get 1', desc: 'Keyboards & Mice', bg: 'bg-gray-900' },
  { label: 'Flash Sale', desc: 'Wearables & Watches', bg: 'bg-red-600' },
];

export default function AccessoriesPage() {
  return (
    <main className="max-w-screen-xl mx-auto px-4 py-8 flex flex-col gap-10">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">&amp; Accessories</h1>
        <p className="text-sm text-gray-500">Enhance your setup with the best accessories</p>
      </div>

      {/* Deal banners */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {deals.map(deal => (
          <button
            key={deal.label}
            className={`${deal.bg} text-white rounded-xl p-6 text-left hover:opacity-90 transition-opacity`}
          >
            <p className="text-lg font-bold mb-1">{deal.label}</p>
            <p className="text-sm opacity-80">{deal.desc}</p>
          </button>
        ))}
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-5">Popular Accessories</h2>
        <ProductSlider products={featuredAccessories} size="large" />
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-5">All Accessories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {featuredAccessories.map(product => (
            <ProductCard key={product.id} product={product} size="large" />
          ))}
        </div>
      </section>
    </main>
  );
}
