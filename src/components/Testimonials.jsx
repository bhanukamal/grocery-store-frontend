import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote:
      'FreshGrocer helped us cut out emergency grocery runs. The produce is so crisp that recipe planning finally feels fun again.',
    name: 'Maya Henderson',
    role: 'Food stylist & mom of two',
    avatar: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=300&q=80',
    stat: 'Saved 4 hrs/week'
  },
  {
    quote:
      'As a nutrition coach, I send clients here. Transparency on sourcing plus lightning-fast delivery keeps everyone consistent.',
    name: 'Marco Alvarez',
    role: 'Holistic nutrition coach',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    stat: 'Clients 2x adherence'
  },
  {
    quote:
      'The zero-waste packaging subscription is a game changer. We track our plastic savings right in the dashboard.',
    name: 'Priya Nadar',
    role: 'Sustainability lead, Studio North',
    avatar: 'https://images.unsplash.com/photo-1544723795-432537f87649?auto=format&fit=crop&w=300&q=80',
    stat: '2.1 tons plastic saved'
  }
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="uppercase tracking-[0.4em] text-xs text-neon-lime/70 mb-4">Voices from the community</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Stories from kitchens powered by FreshGrocer</h2>
          <p className="text-gray-400 mb-8 max-w-xl">
            Families, culinary teams, and wellness coaches rely on our delivery rituals. Hear how the experience fits into their routines.
          </p>

          <div className="flex gap-3">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Show testimonial ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  activeIndex === idx ? 'bg-neon-lime w-12' : 'bg-white/20 w-6'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="orb orb--teal absolute -top-20 -right-10" />
          <div className="orb orb--lime absolute -bottom-10 left-0" />

          <div className="relative glass-card p-8 border border-white/10 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[activeIndex].avatar}
                    alt={testimonials[activeIndex].name}
                    className="w-14 h-14 object-cover rounded-full border-2 border-neon-lime/70"
                  />
                  <div>
                    <p className="font-semibold text-white">{testimonials[activeIndex].name}</p>
                    <p className="text-sm text-gray-400">{testimonials[activeIndex].role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-yellow-400">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={18} fill="currentColor" />
                  ))}
                </div>

                <p className="text-xl leading-relaxed text-gray-100">“{testimonials[activeIndex].quote}”</p>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-neon-lime font-semibold">{testimonials[activeIndex].stat}</span>
                  <span className="text-gray-400">Verified delivery</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
