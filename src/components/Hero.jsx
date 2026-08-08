import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProcessModal from './ProcessModal';

const Hero = () => {
    const [isProcessOpen, setIsProcessOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Blobs */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-neon-lime/20 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />

            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block px-4 py-2 rounded-full glass border-neon-lime/30 text-neon-lime text-sm font-medium mb-6"
                    >
                        🚀 100% Organic & Fresh
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white mb-6">
                        Groceries Delivered <br />
                        <span className="text-gradient">In Minutes</span>
                    </h1>

                    <p className="text-lg text-gray-400 mb-8 max-w-lg">
                        Experience the freshest produce delivered straight to your doorstep with our premium delivery service. Taste the difference today.
                    </p>

                    <div className="flex gap-4">
                        <motion.button
                            onClick={() => navigate('/products')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-neon-lime text-deep-forest font-bold rounded-full flex items-center gap-2 hover:shadow-[0_0_20px_rgba(163,255,18,0.4)] transition-shadow"
                        >
                            Shop Now <ArrowRight size={20} />
                        </motion.button>
                        <motion.button
                            onClick={() => setIsProcessOpen(true)}
                            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 glass rounded-full text-white font-medium"
                        >
                            View Process
                        </motion.button>
                    </div>
                </motion.div>

                <div className="relative h-[500px] hidden md:block">
                    {/* Floating Elements */}
                    <motion.img
                        src="https://cdn-icons-png.flaticon.com/512/2909/2909787.png" // Avocado
                        alt="Avocado"
                        className="absolute top-10 right-10 w-32 h-32 object-contain drop-shadow-2xl z-20"
                        animate={{ y: [-20, 20, -20], rotate: [0, 10, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.img
                        src="https://cdn-icons-png.flaticon.com/512/1135/1135543.png" // Orange
                        alt="Orange"
                        className="absolute bottom-20 left-10 w-40 h-40 object-contain drop-shadow-2xl z-10"
                        animate={{ y: [20, -20, 20], rotate: [0, -15, 0] }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    />
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent rounded-full border border-white/10 backdrop-blur-[2px]"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 10, repeat: Infinity }}
                    />
                </div>
            </div>

            <ProcessModal isOpen={isProcessOpen} onClose={() => setIsProcessOpen(false)} />
        </section>
    );
};

export default Hero;
