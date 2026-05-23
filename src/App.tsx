import { useState } from 'react';
import { Page } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CategoriesPage from './pages/CategoriesPage';
import BrandPage from './pages/BrandPage';
import ComputerPage from './pages/ComputerPage';
import AccessoriesPage from './pages/AccessoriesPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [searchQuery, setSearchQuery] = useState('');

  function handleSearch() {
    if (searchQuery.trim()) {
      setCurrentPage('categories');
    }
  }

  function renderPage() {
    switch (currentPage) {
      case 'home': return <HomePage onNavigate={setCurrentPage} />;
      case 'categories': return <CategoriesPage />;
      case 'brand': return <BrandPage />;
      case 'computer': return <ComputerPage />;
      case 'accessories': return <AccessoriesPage />;
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearch={handleSearch}
      />
      <div className="flex-1">
        {renderPage()}
      </div>
      <Footer currentPage={currentPage} onNavigate={setCurrentPage} />
    </div>
  );
}
