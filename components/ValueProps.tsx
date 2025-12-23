
import React from 'react';

const ValueProps: React.FC = () => {
  const props = [
    {
      icon: 'restaurant',
      title: 'Premium Wagyu',
      desc: 'We only use 100% Australian Wagyu beef for that unmatched juicy texture and flavor.'
    },
    {
      icon: 'speed',
      title: 'Fast Delivery',
      desc: 'Hot and fresh to your doorstep in under 30 minutes, or your next burger is on us.'
    },
    {
      icon: 'eco',
      title: 'Fresh Ingredients',
      desc: 'Locally sourced vegetables and artisanal buns baked fresh every morning.'
    }
  ];

  return (
    <section className="py-20 bg-gray-50/50 dark:bg-gray-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display uppercase text-text-main-light dark:text-text-main-dark">Why Choose Us?</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {props.map((p, idx) => (
            <div key={idx} className="bg-card-light dark:bg-card-dark p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all group">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-icons text-primary text-3xl">{p.icon}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-text-main-light dark:text-text-main-dark">{p.title}</h3>
              <p className="text-text-muted-light dark:text-text-muted-dark leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;
