import React from 'react';
import { Menu, X } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay for mobile */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden ${
          isOpen ? 'block' : 'hidden'
        }`}
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-64 bg-black border-r border-gray-800 z-50 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="text-white text-xl font-semibold">OpenAI</div>
            <X 
              className="w-5 h-5 text-gray-400 md:hidden cursor-pointer hover:text-white transition-colors" 
              onClick={onClose}
            />
          </div>

          <nav className="flex flex-col space-y-4">
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Research</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Safety</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">For Business</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">For Developers</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">ChatGPT</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Sora</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Stories</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">Company</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">News</a>
          </nav>

          <div className="mt-8">
            <button className="w-full bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
              Log in
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;