// src/components/layout/Layout.jsx
import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import FloatingChat from '../ui/FloatingChat';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="md:pl-64">
        <Header onMenuClick={toggleSidebar} />
        <main className="pt-16">
          {children}
        </main>
        <FloatingChat />
        <Footer />
      </div>
    </div>
  );
};

export default Layout;