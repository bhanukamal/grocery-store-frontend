import React from 'react';
import Hero from '../components/Hero';
import ImpactMetrics from '../components/ImpactMetrics';
import CategoriesSpotlight from '../components/CategoriesSpotlight';
import Testimonials from '../components/Testimonials';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, ThermometerSun, Truck, Recycle } from 'lucide-react';

const Home = () => {
    const featureTiles = [
        {
            title: 'Cold-chain freshness',
            desc: 'Insulated micro-hubs keep every green crisp until it hits your counter.',
            icon: ThermometerSun
        },
        {
            title: 'Verified growers',
            desc: 'We audit soil health and pay farmers premium rates for regenerative crops.',
            icon: ShieldCheck
        },
        {
            title: 'Lightning delivery',
            desc: 'Riders launch within 8 minutes of checkout for most city zones.',
            icon: Truck
        },
        {
            title: 'Closed-loop packaging',
            desc: 'Reusable crates + compostable liners collected during the next drop-off.',
            icon: Recycle
        }
    ];

    const ritualSteps = [
        {
            label: '01',
            title: 'Build your weekly ritual',
            desc: 'Schedule recurring drops or tap one-off cravings straight from the Hero section.'
        },
        {
            label: '02',
            title: 'Track ripeness in the app',
            desc: 'Each product card now includes harvest dates and best-by ranges we monitor live.'
        },
        {
            label: '03',
            title: 'Return totes, repeat',
            desc: 'We pick up previous packaging while handing off the next batch—zero clutter.'
        }
    ];

    return (
        <div className="pt-20">
            <Hero />

            <ImpactMetrics />

            <CategoriesSpotlight />

            <section className="py-20 px-6 relative z-10">
                <div className="container mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto text-center"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Why Choose <span className="text-gradient">FreshGrocer?</span>
                        </h2>
                        <p className="text-gray-400 mb-12 text-lg">
                            We maintain a people-first supply chain—respecting farmers, riders, and the dinners you care about.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-16">
                        {featureTiles.map((feature) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="glass-card p-6 border border-white/10"
                            >
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 bg-white/10 rounded-2xl text-neon-lime">
                                        <feature.icon size={24} />
                                    </div>
                                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                                </div>
                                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-16">
                        {ritualSteps.map((step) => (
                            <div key={step.label} className="glass-card p-6 border border-white/10">
                                <span className="text-neon-lime text-sm font-semibold">{step.label}</span>
                                <h4 className="text-2xl font-semibold mt-4 mb-2">{step.title}</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center">
                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-neon-lime text-deep-forest font-bold rounded-full hover:shadow-[0_0_20px_rgba(163,255,18,0.3)] transition-all hover:scale-105"
                        >
                            Start Shopping <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            <Testimonials />
        </div>
    );
};

export default Home;
