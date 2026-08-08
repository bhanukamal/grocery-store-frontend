import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Leaf, Recycle, Clock, Users } from 'lucide-react';

const metrics = [
  {
    icon: Leaf,
    label: 'Local farm partners',
    value: 48,
    description: 'Working directly with regenerative farms across the region.'
  },
  {
    icon: Clock,
    label: 'Average delivery time',
    value: 12,
    suffix: 'min',
    description: 'Cold-chain logistics keep produce crisp from store to door.',
    decimals: 0
  },
  {
    icon: Users,
    label: 'Community members',
    value: 8600,
    description: 'Families trusting FreshGrocer for their weekly essentials.'
  },
  {
    icon: Recycle,
    label: 'Plastic saved this year',
    value: 2.4,
    suffix: ' tons',
    description: 'Reusable crates and compostable bags with every delivery.',
    decimals: 1
  }
];

const useCountUp = (target, isActive, decimals = 0) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    let frame;
    const duration = 1800;
    const precision = Math.pow(10, decimals);
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const next = Math.round(progress * target * precision) / precision;
      setValue(next);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [target, isActive, decimals]);

  return value;
};

const ImpactMetrics = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.4 });

  return (
    <section ref={sectionRef} className="relative py-20 px-6 overflow-hidden">
      <div className="orb orb--lime absolute -top-10 right-10" />
      <div className="orb orb--teal absolute bottom-0 left-10" />

      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="uppercase tracking-[0.3em] text-xs text-neon-lime/70 mb-4">Live sustainability feed</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Mission statistics we track daily</h2>
          <p className="text-gray-400">
            Built-in transparency lets you see the real impact of every basket delivered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {metrics.map((metric) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4 }}
              className="glass-card p-6 border border-white/10 relative overflow-hidden"
            >
              <div className="absolute inset-0 grid-overlay opacity-20" aria-hidden />
              <div className="relative flex items-center gap-3 mb-6">
                <div className="bg-white/10 p-3 rounded-2xl text-neon-lime">
                  <metric.icon size={26} />
                </div>
                <span className="text-sm uppercase tracking-wide text-gray-400">{metric.label}</span>
              </div>
              <AnimatedValue
                target={metric.value}
                suffix={metric.suffix}
                decimals={metric.decimals}
                isActive={isInView}
              />
              <p className="text-sm text-gray-400 mt-4 leading-relaxed">{metric.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AnimatedValue = ({ target, suffix = '', decimals = 0, isActive }) => {
  const value = useCountUp(target, isActive, decimals);

  const formatted = value.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });

  return (
    <div className="text-5xl font-black text-white">
      {formatted}
      <span className="text-2xl font-semibold text-neon-lime/80 ml-2">{suffix}</span>
    </div>
  );
};

export default ImpactMetrics;
