// src/components/layout/Header.jsx
import React from 'react';
import { Search, Menu } from 'lucide-react';

const Header = ({ onMenuClick }) => {
  return (
    <header className="fixed top-0 right-0 bg-black/80 backdrop-blur-sm border-b border-gray-800 z-40 md:ml-64 left-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Menu 
            className="w-5 h-5 text-gray-400 md:hidden cursor-pointer hover:text-white transition-colors"
            onClick={onMenuClick}
          />
          <div className="flex items-center ml-auto">
            <Search className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;