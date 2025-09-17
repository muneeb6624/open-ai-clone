// src/components/sections/home/NewsSection.jsx
import React from 'react';
import NewsCard from '../../home/NewsCardComponent';

const NewsSection = () => {
  const newsItems = [
    {
      title: "Introducing Stargate UK",
      category: "Global Affairs",
      date: "Sep 16, 2025",
      gradient: "bg-gradient-to-br from-pink-400 to-purple-500"
    },
    {
      title: "Teen safety, freedom, and privacy",
      category: "Safety",
      date: "Sep 16, 2025",
      gradient: "bg-gradient-to-br from-cyan-400 to-blue-500",
      image: "Teen safety, freedom, and privacy"
    },
    {
      title: "Building towards age prediction",
      category: "Safety",
      date: "Sep 16, 2025",
      gradient: "bg-gradient-to-br from-pink-300 to-green-300"
    },
    {
      title: "How people are using ChatGPT",
      category: "Research",
      date: "Sep 15, 2025",
      gradient: "bg-gradient-to-br from-purple-300 to-pink-300"
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl text-white font-light">Latest news</h2>
          <button className="text-gray-400 hover:text-white transition-colors">
            View all
          </button>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-6 ">
          {newsItems.map((item, index) => (
            <NewsCard key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;