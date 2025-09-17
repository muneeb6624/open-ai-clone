// src/components/sections/home/BusinessSection.jsx
import React from 'react';
import BusinessCard from '../../home/BusinessCard';

const BusinessSection = () => {
  const businessItems = [
    {
      title: "Shipping smarter agents with every new model",
      category: "API",
      gradient: "bg-gradient-to-br from-red-500 to-orange-400",
      logo: "SafetyKit"
    },
    {
      title: "Scaling domain expertise in complex, regulated domains",
      category: "API", 
      gradient: "bg-gradient-to-br from-orange-600 to-yellow-500",
      logo: "blue/"
    },
    {
      title: "Mixi reimagines communication with ChatGPT",
      category: "ChatGPT",
      gradient: "bg-gradient-to-br from-gray-300 to-gray-100",
      logo: "MIXI"
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl text-white font-light">OpenAI for business</h2>
          <button className="text-gray-400 hover:text-white transition-colors">
            View all
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businessItems.map((item, index) => (
            <BusinessCard key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessSection;