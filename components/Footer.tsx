
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-background-dark border-t border-gray-200 dark:border-gray-800 py-16 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-6">
              <div className="merts-logo rounded-sm">
                <span className="text-lg tracking-tighter">MERT'S</span>
                <span className="text-lg tracking-tighter">BURGER</span>
              </div>
            </div>
            <p className="text-text-muted-light dark:text-text-muted-dark text-sm leading-relaxed max-w-xs">
              Handcrafting the original taste since 2015. We believe in high-quality meat, fresh ingredients, and the perfect crunch.
            </p>
          </div>
          
          <div>
            <h4 className="font-black text-text-main-light dark:text-text-main-dark mb-6 uppercase tracking-widest text-sm">Discover</h4>
            <ul className="space-y-4 text-sm text-text-muted-light dark:text-text-muted-dark font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">Our Menu</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Special Offers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Store Locator</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Nutrition Info</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-black text-text-main-light dark:text-text-main-dark mb-6 uppercase tracking-widest text-sm">Company</h4>
            <ul className="space-y-4 text-sm text-text-muted-light dark:text-text-muted-dark font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Franchising</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-black text-text-main-light dark:text-text-main-dark mb-6 uppercase tracking-widest text-sm">Join the Vibe</h4>
            <div className="flex gap-4">
              {['facebook', 'instagram', 'twitter', 'youtube'].map((platform) => (
                <a 
                  key={platform} 
                  href="#" 
                  className="w-10 h-10 rounded-sm bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-text-muted-light dark:text-text-muted-dark hover:bg-primary hover:text-white transition-all shadow-sm"
                >
                  <span className="material-icons text-lg">public</span>
                </a>
              ))}
            </div>
            <p className="mt-6 text-xs text-text-muted-light dark:text-text-muted-dark font-semibold">
              Get the latest drops & deals.
            </p>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-100 dark:border-gray-800 text-center">
          <p className="text-xs font-bold text-text-muted-light dark:text-text-muted-dark uppercase tracking-widest">
            © {new Date().getFullYear()} MERT'S BURGER. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
