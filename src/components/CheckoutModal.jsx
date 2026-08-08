import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle } from 'lucide-react';

const CheckoutModal = ({ isOpen, onClose, total, onCheckout }) => {
    const [isSuccess, setIsSuccess] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        card: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSuccess(true);
        setTimeout(() => {
            onCheckout();
            setIsSuccess(false);
            setFormData({ name: '', email: '', address: '', card: '' });
            onClose();
        }, 2000);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="fixed inset-0 flex items-center justify-center z-[70] p-4 pointer-events-none"
                    >
                        <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl w-full max-w-lg p-8 pointer-events-auto shadow-2xl relative overflow-hidden">
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                            >
                                <X size={24} />
                            </button>

                            {isSuccess ? (
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                    >
                                        <CheckCircle size={80} className="text-neon-lime mb-6" />
                                    </motion.div>
                                    <h3 className="text-3xl font-bold text-white mb-2">Order Placed!</h3>
                                    <p className="text-gray-400">Thank you for shopping with FreshGrocer.</p>
                                </div>
                            ) : (
                                <>
                                    <h2 className="text-2xl font-bold text-white mb-6">Checkout</h2>
                                    <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/5 flex justify-between items-center">
                                        <span className="text-gray-400">Total Amount</span>
                                        <span className="text-2xl font-bold text-neon-lime">${total.toFixed(2)}</span>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-1">Full Name</label>
                                            <input
                                                required
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-neon-lime focus:outline-none text-white transition-colors"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-1">Email Address</label>
                                            <input
                                                required
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-neon-lime focus:outline-none text-white transition-colors"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-1">Shipping Address</label>
                                            <input
                                                required
                                                type="text"
                                                name="address"
                                                value={formData.address}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-neon-lime focus:outline-none text-white transition-colors"
                                                placeholder="123 Fresh St, Market City"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-1">Card Number (Fake)</label>
                                            <input
                                                required
                                                type="text"
                                                name="card"
                                                value={formData.card}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-neon-lime focus:outline-none text-white transition-colors"
                                                placeholder="0000 0000 0000 0000"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="w-full py-4 mt-4 bg-neon-lime text-deep-forest font-bold rounded-xl hover:shadow-[0_0_20px_rgba(163,255,18,0.3)] transition-all active:scale-95"
                                        >
                                            Complete Order
                                        </button>
                                    </form>
                                </>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CheckoutModal;
