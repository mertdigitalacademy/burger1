
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-primary text-white font-black text-[10px] tracking-[0.2em] uppercase shadow-lg shadow-primary/20">
              <span className="material-icons text-[12px]">local_fire_department</span>
              THE ORIGINAL TASTE
            </div>
            
            <h1 className="text-7xl sm:text-8xl lg:text-9xl font-display uppercase tracking-tighter text-text-main-light dark:text-text-main-dark leading-[0.8] transition-all">
              BITE INTO <br/>
              <span className="text-primary">PURE JOY</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-text-muted-light dark:text-text-muted-dark max-w-lg mx-auto lg:mx-0 font-medium leading-tight">
              Premium Wagyu Beef. Secret Sauce. Hand-pressed Buns. 
              Everything you expect from the <span className="text-primary font-bold">MERT'S</span> legacy.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <a href="#menu" className="group relative px-10 py-5 bg-primary text-white font-black uppercase tracking-widest text-sm rounded-sm overflow-hidden shadow-2xl shadow-primary/40 hover:shadow-primary/60 transition-all transform hover:-translate-y-1">
                <span className="relative flex items-center justify-center gap-3">
                  Grab Yours
                  <span className="material-icons group-hover:translate-x-1 transition-transform">bolt</span>
                </span>
              </a>
              <a href="#menu" className="px-10 py-5 bg-transparent border-2 border-text-main-light dark:border-gray-600 text-text-main-light dark:text-text-main-dark font-black uppercase tracking-widest text-sm rounded-sm hover:bg-text-main-light hover:text-white dark:hover:bg-white dark:hover:text-black transition-all flex items-center justify-center gap-2">
                <span>View Menu</span>
              </a>
            </div>

            <div className="pt-8 flex items-center justify-center lg:justify-start gap-12 border-t border-gray-200 dark:border-gray-800 mt-12">
              <div>
                <p className="text-4xl font-display text-text-main-light dark:text-text-main-dark">150k+</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-text-muted-light dark:text-text-muted-dark">Burgers Served</p>
              </div>
              <div className="h-10 w-px bg-gray-200 dark:bg-gray-800"></div>
              <div>
                <div className="flex text-primary mb-1">
                  <span className="material-icons text-lg">star</span>
                  <span className="material-icons text-lg">star</span>
                  <span className="material-icons text-lg">star</span>
                  <span className="material-icons text-lg">star</span>
                  <span className="material-icons text-lg">star</span>
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-text-muted-light dark:text-text-muted-dark">Top Rated NYC</p>
              </div>
            </div>
          </div>

          <div className="relative mt-12 lg:mt-0">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-radial from-primary/10 to-transparent rounded-full blur-3xl z-0"></div>
            <div className="relative z-10 animate-float flex justify-center">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAurMF7wcON9fQs0qlSnQarjuNzBi1qaPl_ERxTNEMWYGTVvzJ8yoxjfyx-gAY8SU8E12al1HdcUpb3OrzcoUnwgmYq3BeYcgLV0f9LrC06ZiEFaO4hFJxvAZCluJCpsMAoinSgwox__-Slt2qI-ccp_PFcKuX4lf2EGk6U5D-NYh_mbwFfaih8kBv49BlPETBOwCR3l5QMTfSrXrcyy6ZnlSc17hzR1JENKpZm086s0Ed3kna437gsig0dulPX3c9FoPzbqAKOccw" 
                alt="The Mert's Special" 
                className="w-full max-w-md h-auto drop-shadow-[0_35px_35px_rgba(196,18,48,0.3)] object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-0 right-0 bg-primary p-6 rounded-sm shadow-2xl rotate-12 flex flex-col items-center">
                <span className="text-[10px] font-black text-white uppercase tracking-widest opacity-80">Starting at</span>
                <span className="text-4xl font-display text-white">$9.90</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
