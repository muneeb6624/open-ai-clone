// src/components/sections/home/Hero.jsx
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-black pt-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl text-white font-light mb-12">
          What can I help with?
        </h1>
        
        <div className="relative max-w-2xl mx-auto mb-8">
          <input
            type="text"
            placeholder="Plan an itinerary for teens in Hong Kong"
            className="w-full bg-gray-800 text-white placeholder-gray-400 px-6 py-4 rounded-2xl text-lg border border-gray-700 focus:outline-none focus:border-gray-500 transition-colors"
          />
          <button className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-white text-black p-2 rounded-xl hover:bg-gray-200 transition-colors">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex flex-wrap justify-center gap-3">
          <button className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full hover:bg-gray-700 transition-colors">
            Search with ChatGPT
          </button>
          <button className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full hover:bg-gray-700 transition-colors">
            Talk with ChatGPT
          </button>
          <button className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full hover:bg-gray-700 transition-colors">
            Research
          </button>
          <button className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full hover:bg-gray-700 transition-colors">
            Sora
          </button>
          <button className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full hover:bg-gray-700 transition-colors">
            More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;