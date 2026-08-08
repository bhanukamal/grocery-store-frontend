import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag, Plus, Minus } from 'lucide-react';
import CheckoutModal from './CheckoutModal';

const CartSidebar = ({ isOpen, onClose, cartItems, onRemoveItem, onUpdateQuantity, onClearCart, onCheckout }) => {
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const total = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                        />

                        {/* Sidebar */}
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed right-0 top-0 h-full w-full max-w-md glass border-l border-white/10 z-50 p-6 flex flex-col"
                        >
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                    <ShoppingBag className="text-neon-lime" /> Your Cart
                                </h2>
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                                >
                                    <X className="text-gray-400 hover:text-white" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                                {cartItems.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                                        <ShoppingBag size={48} className="mb-4 opacity-50" />
                                        <p>Your cart is empty</p>
                                    </div>
                                ) : (
                                    cartItems.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, x: -50 }}
                                            className="flex gap-4 bg-white/5 p-4 rounded-xl border border-white/5"
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-20 h-20 object-cover rounded-lg"
                                            />
                                            <div className="flex-1 flex flex-col justify-between">
                                                <div>
                                                    <h3 className="font-bold text-white">{item.name}</h3>
                                                    <p className="text-sm text-gray-400">{item.category}</p>
                                                </div>
                                                <div className="flex justify-between items-end mt-2">
                                                    <span className="text-neon-lime font-bold">${item.price}</span>

                                                    <div className="flex items-center gap-3 bg-white/5 rounded-lg p-1">
                                                        <button
                                                            onClick={() => onUpdateQuantity(item.id, -1)}
                                                            disabled={item.quantity <= 1}
                                                            className="p-1 hover:bg-white/10 rounded-md disabled:opacity-30 transition-colors"
                                                        >
                                                            <Minus size={14} className="text-white" />
                                                        </button>
                                                        <span className="text-sm font-bold text-white w-4 text-center">{item.quantity || 1}</span>
                                                        <button
                                                            onClick={() => onUpdateQuantity(item.id, 1)}
                                                            className="p-1 hover:bg-white/10 rounded-md transition-colors"
                                                        >
                                                            <Plus size={14} className="text-white" />
                                                        </button>
                                                    </div>

                                                    <button
                                                        onClick={() => onRemoveItem(item.id)}
                                                        className="text-red-400 hover:text-red-300 transition-colors p-1"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                            </div>

                            <div className="mt-6 pt-6 border-t border-white/10">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-gray-400">Total</span>
                                    <span className="text-3xl font-bold text-white">${total.toFixed(2)}</span>
                                </div>
                                <button
                                    onClick={() => setIsCheckoutOpen(true)}
                                    disabled={cartItems.length === 0}
                                    className="w-full py-4 bg-neon-lime text-deep-forest font-bold rounded-xl hover:shadow-[0_0_20px_rgba(163,255,18,0.3)] transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Checkout Now
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                total={total}
                onCheckout={onCheckout}
            />
        </>
    );
};

export default CartSidebar;
