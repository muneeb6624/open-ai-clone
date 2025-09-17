// src/components/ui/GradientCard.jsx
import React from 'react';

const GradientCard = ({ title, description, gradient, className = "", hasIcon = false }) => {
  return (
    <div className={`${gradient} rounded-2xl p-8 text-white ${className} hover:scale-105 transition-transform duration-300 relative`}>
      {hasIcon && (
        <div className="flex items-center justify-center mb-6">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <div className="grid grid-cols-2 gap-1">
              <div className="w-2 h-4 bg-white rounded-sm"></div>
              <div className="w-2 h-4 bg-white rounded-sm"></div>
              <div className="w-2 h-2 bg-white rounded-sm"></div>
              <div className="w-2 h-2 bg-white rounded-sm"></div>
            </div>
          </div>
        </div>
      )}
      <h3 className="text-2xl font-semibold mb-4">{title}</h3>
      <p className="text-sm opacity-90">{description}</p>
    </div>
  );
};

export default GradientCard;