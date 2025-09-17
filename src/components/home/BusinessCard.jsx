// src/components/ui/BusinessCard.jsx
import React from 'react';

const BusinessCard = ({ title, category, gradient, logo }) => {
  return (
    <div className="cursor-pointer group">
      <div className={`h-64 rounded-2xl mb-4 ${gradient} relative overflow-hidden group-hover:scale-105 transition-transform duration-300 flex items-center justify-center`}>
        {logo && (
          <div className="text-white text-4xl font-bold">
            {logo}
          </div>
        )}
      </div>
      <h3 className="text-xl text-white font-medium mb-2 group-hover:text-gray-300 transition-colors">
        {title}
      </h3>
      <div className="text-sm text-gray-400">
        <span>{category}</span>
      </div>
    </div>
  );
};

export default BusinessCard;