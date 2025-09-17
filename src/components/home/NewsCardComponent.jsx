// src/components/ui/NewsCard.jsx
import React from 'react';

const NewsCard = ({ title, category, date, gradient, image }) => {
  return (
    <div className="flex-1 min-w-[280px] max-w-[320px] cursor-pointer group">
      <div className={`h-48 rounded-2xl mb-4 ${gradient} relative overflow-hidden group-hover:scale-105 transition-transform duration-300`}>
        {image && (
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center p-6">
            <span className="text-white text-center font-medium text-lg leading-tight">{image}</span>
          </div>
        )}
      </div>
      <h3 className="text-xl text-white font-medium mb-2 group-hover:text-gray-300 transition-colors">
        {title}
      </h3>
      <div className="flex items-center space-x-4 text-sm text-gray-400">
        <span>{category}</span>
        <span>{date}</span>
      </div>
    </div>
  );
};

export default NewsCard;