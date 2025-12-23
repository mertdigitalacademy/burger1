
import React from 'react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleDarkMode }) => {
  return (
    <nav className="w-full z-50 fixed top-0 left-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center cursor-pointer group">
            <div className="merts-logo rounded-sm transform group-hover:scale-105 transition-transform">
              <span className="text-xl tracking-tighter">MERT'S</span>
              <span className="text-xl tracking-tighter">BURGER</span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#" className="text-primary px-3 py-2 rounded-md text-sm font-extrabold uppercase tracking-wider">Home</a>
              <a href="#menu" className="text-text-muted-light dark:text-text-muted-dark hover:text-primary dark:hover:text-primary px-3 py-2 rounded-md text-sm font-semibold uppercase tracking-wider transition-colors">Menu</a>
              <a href="#locations" className="text-text-muted-light dark:text-text-muted-dark hover:text-primary dark:hover:text-primary px-3 py-2 rounded-md text-sm font-semibold uppercase tracking-wider transition-colors">Locations</a>
              <a href="#about" className="text-text-muted-light dark:text-text-muted-dark hover:text-primary dark:hover:text-primary px-3 py-2 rounded-md text-sm font-semibold uppercase tracking-wider transition-colors">About</a>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button className="p-2 rounded-full text-text-main-light dark:text-text-main-dark hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative">
              <span className="material-icons">shopping_bag</span>
              <span className="absolute top-1 right-1 h-2 w-2 bg-primary rounded-full"></span>
            </button>
            
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-text-main-light dark:text-text-main-dark hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <span className="material-icons text-xl">{darkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>
            
            <a href="#" className="hidden sm:inline-block bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-sm text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-primary/20">
              Order Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
