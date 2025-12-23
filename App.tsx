
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ValueProps from './components/ValueProps';
import Testimonials from './components/Testimonials';
import CTAForm from './components/CTAForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('color-theme') === 'dark' || 
             (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('color-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('color-theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className="relative overflow-x-hidden min-h-screen flex flex-col">
      <div className="fixed inset-0 texture-overlay opacity-10 z-0"></div>
      
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <main className="flex-grow z-10">
        <Hero />
        <ValueProps />
        <Testimonials />
        <CTAForm />
      </main>

      <Footer />
    </div>
  );
};

export default App;
