import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const ProductCard = ({ product, onAddToCart }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="glass-card p-4 relative group overflow-hidden"
        >
            <div className="absolute top-0 right-0 bg-neon-lime text-deep-forest text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
                {product.category}
            </div>

            <div className="h-48 w-full mb-4 overflow-hidden rounded-xl relative">
                <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onAddToCart(product)}
                        className="bg-white text-deep-forest p-3 rounded-full shadow-lg transform translate-y-10 group-hover:translate-y-0 transition-transform duration-300"
                    >
                        <Plus size={24} />
                    </motion.button>
                </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-1">{product.name}</h3>
            <p className="text-gray-400 text-sm mb-3 line-clamp-2">{product.description}</p>

            <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-neon-lime">${product.price}</span>
                <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <span key={star} className="text-yellow-500 text-xs">★</span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
