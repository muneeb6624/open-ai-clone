// src/pages/Home.jsx
import React from 'react';
import Hero from '../../components/sections/home/Hero';
import NewsSection from '../../components/sections/home/NewsSection';
import StoriesSection from '../../components/sections/home/StoriesSection';
import BusinessSection from '../../components/sections/home/BusinessSection';
import GPT5Banner from '../../components/sections/home/GPT5Banner';

const Home = () => {
  return (
    <div className="bg-black">
      <Hero />
      <GPT5Banner />
      <NewsSection />
      <StoriesSection />
      <BusinessSection />
    </div>
  );
};

export default Home;