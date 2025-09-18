import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Watch, ShoppingBag } from 'lucide-react';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoClick = () => {
    navigate('/');
  };

  const handleOrdersClick = () => {
    navigate('/orders');
  };

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={handleLogoClick}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <Watch className="text-blue-600" size={28} />
            <span className="text-xl font-bold text-gray-800">WatchStore</span>
          </button>
          
          <button
            onClick={handleOrdersClick}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              location.pathname === '/orders'
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <ShoppingBag size={20} />
            <span>My Orders</span>
          </button>
        </div>
      </div>
    </header>
  );
}