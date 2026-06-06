import { ArrowRight } from 'lucide-react';
import { popularProducts, bestSellingProducts } from '../data';
import ProductSlider from '../components/ProductSlider';
import { Page } from '../types';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <main className="max-w-screen-xl mx-auto px-4 py-8 flex flex-col gap-12">
      {/* Hero banner */}
      <section className="relative rounded-2xl overflow-hidden bg-gray-900 text-white min-h-[220px] flex items-center">
        <img
          src="https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 px-8 py-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-400 mb-2">New Arrivals 2026</p>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4 max-w-lg">
            Next-Gen Tech<br />At Your Fingertips
          </h1>
          <div className="flex gap-3">
            <button
              onClick={() => onNavigate('categories')}
              className="px-5 py-2 bg-blue-600 rounded text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Shop Now
            </button>
            <button
              onClick={() => onNavigate('brand')}
              className="px-5 py-2 bg-white/10 border border-white/30 rounded text-sm font-medium hover:bg-white/20 transition-colors"
            >
              Explore Brands
            </button>
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-5">Popular Products</h2>
        <ProductSlider products={popularProducts} size="large" />
      </section>

      {/* Best Selling */}
      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-5">Best Selling</h2>
        <ProductSlider products={bestSellingProducts} size="small" />
      </section>

      {/* Explore more bar */}
      <section className="flex items-center justify-between border-t border-gray-100 pt-6">
        <button
          onClick={() => onNavigate('categories')}
          className="flex items-center gap-2 text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors"
        >
          Explore more <ArrowRight size={15} />
        </button>
        <div className="flex gap-3">
          <button
            onClick={() => onNavigate('categories')}
            className="px-5 py-2 border border-gray-300 rounded text-sm font-medium text-gray-800 hover:bg-gray-50 transition-colors"
          >
            View All
          </button>
          <button
            onClick={() => onNavigate('categories')}
            className="px-5 py-2 bg-blue-600 rounded text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            See Deals
          </button>
        </div>
      </section>
    </main>
  );
}
