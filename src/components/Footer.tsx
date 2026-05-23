import { Home, Grid2x2 as Grid, Star, User } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function Footer({ currentPage, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="max-w-screen-xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button
            onClick={() => onNavigate('home')}
            className={`transition-colors ${currentPage === 'home' ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Home size={18} />
          </button>
          <button
            onClick={() => onNavigate('categories')}
            className={`transition-colors ${currentPage === 'categories' ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Grid size={18} />
          </button>
          <button
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Star size={18} />
          </button>
          <button
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <User size={18} />
          </button>
        </div>
        <p className="text-xs text-gray-400">© 2026 DRS Store • Trusted tech since 2014</p>
      </div>
    </footer>
  );
}
