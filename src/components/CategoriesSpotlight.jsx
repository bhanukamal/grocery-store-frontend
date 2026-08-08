import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Droplets, Sprout } from 'lucide-react';

const spotlight = [
  {
    title: 'Morning Harvest Boxes',
    description: 'Chef-picked produce sets that rotate every sunrise.',
    stat: '12 curated combos',
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=900&q=80',
    icon: Sparkles,
    hue: 'from-amber-500/30 via-rose-400/10 to-transparent'
  },
  {
    title: 'Hydration Heroes',
    description: 'Cold-pressed juices and infused waters made daily.',
    stat: '9 seasonal flavors',
    badge: 'New drop',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80',
    icon: Droplets,
    hue: 'from-sky-400/30 via-cyan-300/10 to-transparent'
  },
  {
    title: 'Plant-forward pantry',
    description: 'Zero-waste staples and nutrient-rich proteins.',
    stat: '43 sustainable picks',
    badge: 'Staff fave',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
    icon: Sprout,
    hue: 'from-emerald-400/30 via-lime-300/10 to-transparent'
  }
];

const CategoriesSpotlight = () => {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto relative">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <p className="uppercase tracking-[0.4em] text-xs text-neon-lime/70 mb-3">Drop of the week</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Curated collections built for real habits</h2>
          <p className="text-gray-400">
            Tap into chef-built bundles to skip the guesswork and keep your kitchen inspiring.
          </p>
        </div>

        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4">
          {spotlight.map((category, idx) => (
            <motion.article
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="min-w-[320px] md:min-w-[360px] lg:min-w-[380px] glass-card p-6 flex flex-col gap-5 relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.hue} pointer-events-none rounded-2xl opacity-60`} />
              <div className="relative flex items-center justify-between">
                <span className="text-sm uppercase tracking-wide text-gray-300">{category.badge}</span>
                <category.icon className="text-neon-lime" size={22} />
              </div>

              <div className="relative">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-48 object-cover rounded-xl border border-white/10"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl" />
                <p className="absolute bottom-4 left-4 text-sm font-semibold text-white/90">{category.stat}</p>
              </div>

              <div className="relative space-y-3">
                <h3 className="text-2xl font-semibold">{category.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{category.description}</p>
              </div>

              <div className="relative flex items-center justify-between text-sm text-neon-lime/80">
                <span>Explore collection</span>
                <svg width="48" height="16" viewBox="0 0 48 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 8H43" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M35 3L43 8L35 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSpotlight;
