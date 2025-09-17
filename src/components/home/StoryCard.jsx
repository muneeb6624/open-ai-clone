// src/components/ui/StoryCard.jsx
import React from 'react';

const StoryCard = ({ title, category, date, image, readTime, gradient }) => {
  return (
    <div className="flex-1 min-w-[320px] max-w-[380px] cursor-pointer group">
      <div className="h-64 rounded-2xl mb-4 overflow-hidden group-hover:scale-105 transition-transform duration-300">
        {image ? (
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className={`w-full h-full ${gradient || 'bg-gradient-to-br from-green-400 to-blue-500'}`}></div>
        )}
      </div>
      <h3 className="text-xl text-white font-medium mb-2 group-hover:text-gray-300 transition-colors">
        {title}
      </h3>
      <div className="flex items-center space-x-4 text-sm text-gray-400">
        <span>{category}</span>
        <span>{date}</span>
        {readTime && <span>{readTime}</span>}
      </div>
    </div>
  );
};

export default StoryCard;