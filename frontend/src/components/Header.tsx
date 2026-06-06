import { useState } from 'react';
import { Search, Zap } from 'lucide-react';
import { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearch: () => void;
}

export default function Header({ currentPage, onNavigate, searchQuery, onSearchChange, onSearch }: HeaderProps) {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const navItems: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Categories', page: 'categories' },
    { label: 'Brand', page: 'brand' },
    { label: 'Computer', page: 'computer' },
    { label: '& Accessories', page: 'accessories' },
  ];

  return (
    <>
      <header className="bg-white border-b border-gray-200">
        {/* Top bar */}
        <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => onNavigate('home')} className="flex items-center gap-2 select-none">
            <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center">
              <Zap size={18} className="text-white fill-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">DRS</span>
            <span className="text-sm text-gray-500 font-normal ml-1 hidden sm:block">Digital Retail Store</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-sm hidden sm:block">About</span>
            <button
              onClick={() => setShowLogin(true)}
              className="px-4 py-1.5 border border-gray-300 rounded text-sm font-medium text-gray-800 hover:bg-gray-50 transition-colors"
            >
              Login
            </button>
            <span className="text-gray-400 text-sm hidden sm:block">or</span>
            <button
              onClick={() => setShowRegister(true)}
              className="px-4 py-1.5 bg-blue-600 rounded text-sm font-medium text-white hover:bg-blue-700 transition-colors"
            >
              Register
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div className="max-w-screen-xl mx-auto px-4 pb-3 flex items-center gap-0">
          <div className="flex-1 flex items-center border border-gray-300 rounded-l px-3 py-2 bg-white focus-within:border-blue-400 transition-colors">
            <Search size={16} className="text-gray-400 mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && onSearch()}
              placeholder="Search laptops, phones, accessories, brands..."
              className="flex-1 text-sm outline-none text-gray-700 placeholder-gray-400"
            />
          </div>
          <button
            onClick={onSearch}
            className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-r text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            <Search size={15} />
            Search
          </button>
        </div>

        {/* Navigation */}
        <nav className="border-t border-gray-100">
          <div className="max-w-screen-xl mx-auto px-4">
            <ul className="flex items-center gap-1">
              {navItems.map(item => (
                <li key={item.page}>
                  <button
                    onClick={() => onNavigate(item.page)}
                    className={`px-3 py-3 text-sm font-medium transition-colors relative ${
                      currentPage === item.page
                        ? 'text-blue-600'
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    {item.label}
                    {currentPage === item.page && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setShowLogin(false)}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-4 p-8" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-gray-900 mb-1">Welcome back</h2>
            <p className="text-sm text-gray-500 mb-6">Sign in to your DRS account</p>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
                <input type="email" placeholder="you@example.com" className="w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Password</label>
                <input type="password" placeholder="••••••••" className="w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500 transition-colors" />
              </div>
              <button className="w-full bg-blue-600 text-white rounded py-2 text-sm font-medium hover:bg-blue-700 transition-colors">
                Sign In
              </button>
              <p className="text-center text-xs text-gray-500">
                Don't have an account?{' '}
                <button onClick={() => { setShowLogin(false); setShowRegister(true); }} className="text-blue-600 font-medium">Register</button>
              </p>
            </div>
            <button onClick={() => setShowLogin(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-lg leading-none">×</button>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {showRegister && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setShowRegister(false)}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-4 p-8 relative" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-gray-900 mb-1">Create account</h2>
            <p className="text-sm text-gray-500 mb-6">Join DRS Digital Retail Store</p>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" placeholder="Your name" className="w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
                <input type="email" placeholder="you@example.com" className="w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Password</label>
                <input type="password" placeholder="••••••••" className="w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500 transition-colors" />
              </div>
              <button className="w-full bg-blue-600 text-white rounded py-2 text-sm font-medium hover:bg-blue-700 transition-colors">
                Create Account
              </button>
              <p className="text-center text-xs text-gray-500">
                Already have an account?{' '}
                <button onClick={() => { setShowRegister(false); setShowLogin(true); }} className="text-blue-600 font-medium">Login</button>
              </p>
            </div>
            <button onClick={() => setShowRegister(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-lg leading-none">×</button>
          </div>
        </div>
      )}
    </>
  );
}
