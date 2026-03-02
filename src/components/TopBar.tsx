import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface TopBarProps {
  cartCount?: number;
  onCartClick?: () => void;
  onMenuClick?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ cartCount = 0, onCartClick, onMenuClick }) => {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100 sticky top-0 z-50">
      <div 
        className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
        onClick={onMenuClick}
      >
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
          К
        </div>
        <h1 className="text-lg font-bold text-gray-900 tracking-tight">
          Каждому Своё
        </h1>
      </div>
      <button 
        onClick={onCartClick}
        className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors relative"
      >
        <ShoppingBag className="w-6 h-6" />
        {cartCount > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full border border-white flex items-center justify-center text-[10px] text-white font-bold">
            {cartCount}
          </span>
        )}
      </button>
    </header>
  );
};
