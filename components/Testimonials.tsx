
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Alex Johnson",
      role: "Food Blogger",
      text: "Literally the best wagyu burger I've had in years. The secret sauce is actually magical.",
      avatar: "https://picsum.photos/id/64/100/100"
    },
    {
      name: "Sarah Miller",
      role: "Local Guide",
      text: "The service is just as good as the food. Always hot, always fresh. Mert's is my go-to!",
      avatar: "https://picsum.photos/id/65/100/100"
    },
    {
      name: "Michael Chen",
      role: "Burger Enthusiast",
      text: "Double Beef is a beast. Don't skip the truffle fries either. 5 stars easily.",
      avatar: "https://picsum.photos/id/66/100/100"
    }
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display uppercase text-text-main-light dark:text-text-main-dark">Voice of Eaters</h2>
          <p className="text-text-muted-light dark:text-text-muted-dark mt-2">Don't just take our word for it.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="flex flex-col bg-card-light dark:bg-card-dark p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 italic relative">
              <span className="material-icons absolute top-4 right-4 text-primary/10 text-6xl">format_quote</span>
              <p className="text-text-main-light dark:text-text-main-dark mb-8 relative z-10">"{r.text}"</p>
              <div className="mt-auto flex items-center gap-4">
                <img src={r.avatar} alt={r.name} className="w-12 h-12 rounded-full object-cover border-2 border-primary/20" />
                <div>
                  <h4 className="font-bold text-text-main-light dark:text-text-main-dark not-italic">{r.name}</h4>
                  <p className="text-xs text-text-muted-light dark:text-text-muted-dark not-italic">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
