import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductSliderProps {
  products: Product[];
  size?: 'large' | 'small';
}

export default function ProductSlider({ products, size = 'large' }: ProductSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const cardWidth = size === 'large' ? 292 : 200;
  const gap = 16;
  const visibleCount = 4;
  const visibleWidth = visibleCount * cardWidth + (visibleCount - 1) * gap;

  function checkScroll() {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }

  useEffect(() => {
    checkScroll();
    const el = trackRef.current;
    el?.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el?.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [products]);

  function scroll(dir: 'left' | 'right') {
    const el = trackRef.current;
    if (!el) return;
    const amount = (cardWidth + gap) * 2;
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  }

  const showSlider = products.length > 4;

  return (
    <div className="relative">
      {showSlider && canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-8 h-8 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
        >
          <ChevronLeft size={16} className="text-gray-700" />
        </button>
      )}

      <div
        ref={trackRef}
        className={`flex gap-4 overflow-x-auto scrollbar-hide ${showSlider ? 'snap-x snap-mandatory' : ''}`}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {products.map(product => (
          <div
            key={product.id}
            className="snap-start shrink-0"
            style={{ width: size === 'large' ? `${cardWidth}px` : `${cardWidth}px` }}
          >
            <ProductCard product={product} size={size} />
          </div>
        ))}
      </div>

      {showSlider && canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-8 h-8 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
        >
          <ChevronRight size={16} className="text-gray-700" />
        </button>
      )}

      {showSlider && (
        <style>{`.scrollbar-hide::-webkit-scrollbar { display: none; }`}</style>
      )}
    </div>
  );
}
