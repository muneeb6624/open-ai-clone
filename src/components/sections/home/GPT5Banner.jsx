// src/components/sections/home/GPT5Banner.jsx
import React, { useState } from 'react';
import { Play, Pause } from 'lucide-react';
import GradientCard from '../../ui/GradientCard';

const GPT5Banner = () => {
  const [isPlaying, setIsPlaying] = useState(true);

  const sideCards = [
    {
      title: "Introducing upgrades to Codex",
      description: "Release • 8 min read",
      gradient: "bg-gradient-to-br from-cyan-400 to-blue-500"
    },
    {
      title: "Introducing gpt-realtime and Realtime API updates", 
      description: "Product • 8 min read",
      gradient: "bg-gradient-to-br from-purple-500 to-blue-600",
      hasIcon: true
    },
    {
      title: "Introducing upgrades to Codex",
      description: "Release • 8 min read",
      gradient: "bg-gradient-to-br from-cyan-400 to-blue-500"
    },
    {
      title: "Introducing gpt-realtime and Realtime API updates", 
      description: "Product • 8 min read",
      gradient: "bg-gradient-to-br from-purple-500 to-blue-600",
      hasIcon: true
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Mobile: Stack vertically */}
        <div className="lg:hidden space-y-6">
          {/* Banner first on mobile */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500 aspect-[4/3]">
            <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
              <div>
                <h1 className="text-6xl font-bold mb-4 leading-none">GPT-5</h1>
                <h2 className="text-2xl font-light mb-2">GPT-5 is here</h2>
                <p className="text-lg opacity-95">
                  Our smartest, fastest, and most useful model yet.
                </p>
              </div>
              
              <button 
                className="absolute bottom-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
            </div>
          </div>
          
          {/* Cards below banner on mobile */}
          <div className="space-y-4">
            {sideCards.map((card, index) => (
              <GradientCard
                key={index}
                title={card.title}
                description={card.description}
                gradient={card.gradient}
                className="aspect-[2/1]"
                hasIcon={card.hasIcon}
              />
            ))}
          </div>
        </div>

        {/* Desktop: Side by side with sticky */}
        <div className="hidden lg:flex gap-8">
          {/* Left Sticky Banner */}
          <div className="w-[75%]">
            <div className="sticky top-20">
              <div className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500 aspect-[3/4] max-h-[85vh]">
                <div className="absolute inset-0 p-12 flex flex-col justify-between text-white">
                  <div>
                    <h1 className="text-8xl font-bold mb-6 leading-none">GPT-5</h1>
                    <h2 className="text-4xl font-light mb-4">GPT-5 is here</h2>
                    <p className="text-xl opacity-95 max-w-md">
                      Our smartest, fastest, and most useful model yet.
                    </p>
                  </div>
                  
                  <button 
                    className="absolute bottom-12 right-12 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrollable Cards - One per row */}
          <div className="w-[25%] space-y-6 pt-8">
            {sideCards.map((card, index) => (
              <GradientCard
                key={index}
                title={card.title}
                description={card.description}
                gradient={card.gradient}
                className="aspect-[2/1]"
                hasIcon={card.hasIcon}
              />
            ))}
            
            {/* Extra space for proper scroll behavior */}
            <div className="h-96"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GPT5Banner;