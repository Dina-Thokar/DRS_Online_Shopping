import { allProducts } from '../data';
import ProductCard from '../components/ProductCard';
import ProductSlider from '../components/ProductSlider';

const computerProducts = allProducts.filter(p => p.category === 'computer');
const featuredComputers = [
  ...computerProducts,
  ...allProducts.filter(p => p.category !== 'computer').slice(0, 2),
];

const specs = [
  { label: 'Processors', value: 'Intel & AMD latest gen', icon: '⚙️' },
  { label: 'RAM Options', value: '8GB to 128GB DDR5', icon: '🧠' },
  { label: 'Storage', value: 'SSD up to 8TB NVMe', icon: '💾' },
  { label: 'Display', value: '4K, QHD, 165Hz+', icon: '🖥️' },
];

export default function ComputerPage() {
  return (
    <main className="max-w-screen-xl mx-auto px-4 py-8 flex flex-col gap-10">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Computer</h1>
        <p className="text-sm text-gray-500">Laptops, desktops, monitors and more</p>
      </div>

      {/* Spec highlights */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {specs.map(spec => (
          <div key={spec.label} className="border border-gray-200 rounded-xl bg-white p-5 flex flex-col gap-2">
            <span className="text-2xl">{spec.icon}</span>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{spec.label}</p>
            <p className="text-sm font-medium text-gray-800">{spec.value}</p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-5">Top Computers & Peripherals</h2>
        <ProductSlider products={featuredComputers} size="large" />
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-5">All Computer Products</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {featuredComputers.map(product => (
            <ProductCard key={product.id} product={product} size="large" />
          ))}
        </div>
      </section>
    </main>
  );
}
