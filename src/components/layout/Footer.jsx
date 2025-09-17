// src/components/layout/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-medium mb-4">Our Research</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Research Index</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Research Overview</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Research Residency</a></li>
            </ul>
            <h3 className="text-white font-medium mb-4 mt-8">Latest Advancements</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">GPT-5</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">OpenAI o3</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">OpenAI o4-mini</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">GPT-4o</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">GPT-4o mini</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Sora</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-medium mb-4">ChatGPT</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Explore ChatGPT ↗</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Business</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Enterprise</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Education</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Pricing ↗</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Download ↗</a></li>
            </ul>
            <h3 className="text-white font-medium mb-4 mt-8">Sora</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Sora Overview</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Sora log in ↗</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-medium mb-4">For Business</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Business Overview</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Solutions</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact Sales</a></li>
            </ul>
            <h3 className="text-white font-medium mb-4 mt-8">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Our Charter</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Brand</a></li>
            </ul>
            <h3 className="text-white font-medium mb-4 mt-8">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Help Center ↗</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-medium mb-4">Terms & Policies</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Use</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Other Policies</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;