// src/components/sections/home/StoriesSection.jsx
import React from 'react';
import StoryCard from '../../home/StoryCard';

const StoriesSection = () => {
  const stories = [
    {
      title: "Coding and design with GPT-5",
      category: "GPT-5",
      date: "Aug 7, 2025",
      readTime: "2 min read",
      gradient: "bg-gradient-to-br from-green-400 to-blue-500"
    },
    {
      title: "Creative writing with GPT-5", 
      category: "GPT-5",
      date: "Aug 7, 2025",
      readTime: "2 min read",
      gradient: "bg-gradient-to-br from-purple-400 to-pink-500"
    },
    {
      title: "Medical research with GPT-5",
      category: "GPT-5", 
      date: "Aug 7, 2025",
      readTime: "2 min read",
      gradient: "bg-gradient-to-br from-gray-600 to-gray-800"
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl text-white font-light">Stories</h2>
          <button className="text-gray-400 hover:text-white transition-colors">
            View all
          </button>
        </div>
        
        <div className="flex flex-wrap gap-6">
          {stories.map((item, index) => (
            <StoryCard key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoriesSection;