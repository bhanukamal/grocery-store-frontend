import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Sparkles, RefreshCw } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Products = ({ addToCart }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [sortOption, setSortOption] = useState('featured');

    const categories = ['All', ...new Set(products.map(p => p.category))];

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    const sortedProducts = useMemo(() => {
        const data = [...filteredProducts];
        switch (sortOption) {
            case 'price-low-high':
                return data.sort((a, b) => a.price - b.price);
            case 'price-high-low':
                return data.sort((a, b) => b.price - a.price);
            case 'name':
                return data.sort((a, b) => a.name.localeCompare(b.name));
            default:
                return data;
        }
    }, [filteredProducts, sortOption]);

    const insights = useMemo(() => {
        if (sortedProducts.length === 0) {
            return { total: 0, averagePrice: 0, bestDeal: null };
        }

        const total = sortedProducts.length;
        const sum = sortedProducts.reduce((acc, item) => acc + item.price, 0);
        const bestDeal = sortedProducts.reduce((best, item) => (item.price < best.price ? item : best), sortedProducts[0]);

        return {
            total,
            averagePrice: sum / total,
            bestDeal
        };
    }, [sortedProducts]);

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Our <span className="text-gradient">Products</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                        Explore our wide selection of fresh, organic, and locally sourced products.
                    </p>

                    {/* Search and Filter Controls */}
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                            <div className="flex w-full md:max-w-sm items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                                <Sparkles size={18} className="text-neon-lime" />
                                <input
                                    type="text"
                                    placeholder="Search peaches, greens, etc..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <SlidersHorizontal size={18} className="text-gray-400" />
                                <select
                                    value={sortOption}
                                    onChange={(e) => setSortOption(e.target.value)}
                                    className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-neon-lime"
                                >
                                    <option value="featured">Featured</option>
                                    <option value="price-low-high">Price: Low to High</option>
                                    <option value="price-high-low">Price: High to Low</option>
                                    <option value="name">Name A-Z</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full justify-center flex-wrap no-scrollbar">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-4 py-2 rounded-full whitespace-nowrap transition-all border ${selectedCategory === category
                                        ? 'bg-neon-lime text-deep-forest font-bold border-neon-lime'
                                        : 'bg-white/5 hover:bg-white/10 text-white border-white/10'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        {(searchQuery || selectedCategory !== 'All') && (
                            <div className="flex flex-wrap gap-3 justify-center text-sm">
                                {searchQuery && (
                                    <span className="glass px-3 py-1 rounded-full border border-white/10">
                                        Search: {searchQuery}
                                    </span>
                                )}
                                {selectedCategory !== 'All' && (
                                    <span className="glass px-3 py-1 rounded-full border border-white/10">
                                        Category: {selectedCategory}
                                    </span>
                                )}
                                <button
                                    onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                                    className="inline-flex items-center gap-1 text-neon-lime hover:underline"
                                >
                                    <RefreshCw size={14} /> Reset
                                </button>
                            </div>
                        )}
                    </div>
                </motion.div>

                {insights.total > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass-card p-6 border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12"
                    >
                        <div>
                            <p className="text-sm uppercase tracking-[0.3em] text-neon-lime/70">Fresh shelf insights</p>
                            <h3 className="text-2xl font-semibold">{insights.total} items ready right now</h3>
                            <p className="text-gray-400 text-sm mt-1">Avg price ${insights.averagePrice.toFixed(2)}</p>
                        </div>

                        {insights.bestDeal && (
                            <div className="bg-white/5 rounded-2xl px-5 py-3 border border-white/5">
                                <p className="text-sm text-gray-400">Best cart add</p>
                                <p className="font-semibold text-white">{insights.bestDeal.name}</p>
                                <span className="text-neon-lime font-bold text-lg">${insights.bestDeal.price.toFixed(2)}</span>
                            </div>
                        )}
                    </motion.div>
                )}

                {sortedProducts.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">
                        <p className="text-xl">No products found matching your criteria.</p>
                        <button
                            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                            className="mt-4 text-neon-lime hover:underline"
                        >
                            Clear filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {sortedProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={addToCart}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Products;
