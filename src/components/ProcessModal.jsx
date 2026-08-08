import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, ShoppingCart, Truck } from 'lucide-react';

const ProcessModal = ({ isOpen, onClose }) => {
    const steps = [
        {
            icon: Search,
            title: "Browse & Select",
            desc: "Explore our wide range of fresh, organic produce and premium groceries.",
            color: "text-blue-400",
            bg: "bg-blue-400/10"
        },
        {
            icon: ShoppingCart,
            title: "Easy Checkout",
            desc: "Add items to your cart and pay securely with our streamlined checkout.",
            color: "text-neon-lime",
            bg: "bg-neon-lime/10"
        },
        {
            icon: Truck,
            title: "Fast Delivery",
            desc: "We deliver straight to your doorstep in eco-friendly packaging within minutes.",
            color: "text-purple-400",
            bg: "bg-purple-400/10"
        }
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-[#1a1a1a] border border-white/10 rounded-3xl p-8 max-w-4xl w-full pointer-events-auto relative overflow-hidden"
                        >
                            {/* Decorative Background */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-lime/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

                            <button
                                onClick={onClose}
                                className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                            >
                                <X size={24} />
                            </button>

                            <div className="text-center mb-12 relative z-10">
                                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                    How <span className="text-neon-lime">FreshGrocer</span> Works
                                </h2>
                                <p className="text-gray-400 max-w-xl mx-auto">
                                    Experience the simplest way to get fresh groceries delivered to your home.
                                </p>
                            </div>

                            <div className="grid md:grid-cols-3 gap-8 relative z-10">
                                {steps.map((step, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 + 0.2 }}
                                        className="bg-white/5 p-6 rounded-2xl border border-white/5 text-center group hover:bg-white/10 transition-colors"
                                    >
                                        <div className={`w-16 h-16 ${step.bg} ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                            <step.icon size={32} />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                                        <p className="text-gray-400 text-sm leading-relaxed">
                                            {step.desc}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="mt-12 text-center relative z-10">
                                <button
                                    onClick={onClose}
                                    className="px-8 py-3 bg-neon-lime text-deep-forest font-bold rounded-xl hover:shadow-[0_0_20px_rgba(163,255,18,0.3)] transition-all hover:scale-105"
                                >
                                    Get Started
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ProcessModal;
