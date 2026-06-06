import { brands, allProducts } from '../data';
import ProductCard from '../components/ProductCard';

export default function BrandPage() {
  return (
    <main className="max-w-screen-xl mx-auto px-4 py-8 flex flex-col gap-10">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Brands</h1>
        <p className="text-sm text-gray-500">Explore products by brand</p>
      </div>

      <section>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {brands.map(brand => (
            <button
              key={brand.id}
              className="flex items-center gap-4 p-5 border border-gray-200 rounded-xl bg-white hover:shadow-md hover:border-blue-200 transition-all duration-200 group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-sm font-bold shrink-0 group-hover:scale-110 transition-transform duration-200"
                style={{ backgroundColor: brand.color }}
              >
                {brand.logo}
              </div>
              <div className="text-left min-w-0">
                <p className="text-sm font-semibold text-gray-800 truncate">{brand.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">View products</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-5">Featured Products</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {allProducts.slice(0, 8).map(product => (
            <ProductCard key={product.id} product={product} size="large" />
          ))}
        </div>
      </section>
    </main>
  );
}
