
import React, { useState } from 'react';

const CTAForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      // Simulate API call
      setSubmitted(true);
    }
  };

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 skew-y-3 transform origin-right"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-card-light dark:bg-card-dark p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800 text-center">
          {!submitted ? (
            <>
              <h2 className="text-4xl md:text-5xl font-display uppercase text-text-main-light dark:text-text-main-dark mb-4">
                Join the <span className="text-primary">Burger Club</span>
              </h2>
              <p className="text-text-muted-light dark:text-text-muted-dark mb-8 max-w-lg mx-auto">
                Sign up for our newsletter and get <span className="font-bold text-primary">20% OFF</span> your first order! Plus, get early access to limited edition flavors.
              </p>
              
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full sm:w-auto px-6 py-4 rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-text-main-light dark:text-text-main-dark focus:ring-primary focus:border-primary transition-all"
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full sm:w-auto px-6 py-4 rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-text-main-light dark:text-text-main-dark focus:ring-primary focus:border-primary transition-all"
                />
                <button 
                  type="submit" 
                  className="w-full sm:w-auto px-10 py-4 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-lg shadow-primary/30 transition-all transform hover:-translate-y-1 active:scale-95"
                >
                  Get Code
                </button>
              </form>
              <p className="text-xs text-text-muted-light dark:text-text-muted-dark mt-6">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </>
          ) : (
            <div className="py-10 animate-in fade-in duration-700">
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="material-icons text-4xl">check_circle</span>
              </div>
              <h2 className="text-3xl font-display uppercase text-text-main-light dark:text-text-main-dark mb-2">Welcome to the Club, {formData.name}!</h2>
              <p className="text-text-muted-light dark:text-text-muted-dark">
                Check your inbox at <strong>{formData.email}</strong> for your exclusive 20% discount code.
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-8 text-primary font-bold hover:underline"
              >
                Go Back
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CTAForm;
