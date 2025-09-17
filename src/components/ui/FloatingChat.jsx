// src/components/ui/FloatingChat.jsx
import React from 'react';
import { ChevronRight } from 'lucide-react';

const FloatingChat = () => {
  return (
    <div className="fixed bottom-6 left-1/2 sm:left-[60%] transform -translate-x-1/2 z-40">
      <button className="bg-gray-700/90 backdrop-blur-sm text-white px-6 py-3 rounded-full flex items-center space-x-2 hover:bg-gray-600 transition-all shadow-lg">
        <span>Ask ChatGPT</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default FloatingChat;