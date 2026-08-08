import React, { useState, useEffect } from 'react';
import { ShoppingCart, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ cartCount, onOpenCart, currentUser }) => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' }
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 cursor-pointer group">
                    <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.7 }}
                        className="bg-neon-lime p-2 rounded-full text-deep-forest"
                    >
                        <Leaf size={24} />
                    </motion.div>
                    <span className="text-2xl font-bold tracking-tighter text-white group-hover:text-neon-lime transition-colors">
                        Fresh<span className="font-light">Grocer</span>
                    </span>
                </Link>

                <div className="flex items-center gap-6">
                    <ul className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
                        {navItems.map((item) => (
                            <li key={item.name}>
                                <Link
                                    to={item.path}
                                    className={`hover:text-neon-lime transition-colors ${location.pathname === item.path ? 'text-neon-lime' : ''}`}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                        {currentUser ? (
                            <li>
                                <Link
                                    to="/profile"
                                    className={`hover:text-neon-lime transition-colors ${location.pathname === '/profile' ? 'text-neon-lime' : ''}`}
                                >
                                    Profile
                                </Link>
                            </li>
                        ) : (
                            <li>
                                <Link
                                    to="/login"
                                    className={`hover:text-neon-lime transition-colors ${location.pathname === '/login' ? 'text-neon-lime' : ''}`}
                                >
                                    Login
                                </Link>
                            </li>
                        )}
                    </ul>

                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onOpenCart}
                        className="relative p-3 glass rounded-full hover:bg-white/20 transition-colors"
                    >
                        <ShoppingCart size={20} className="text-white" />
                        <AnimatePresence>
                            {cartCount > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    exit={{ scale: 0 }}
                                    className="absolute -top-1 -right-1 bg-neon-lime text-deep-forest text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full"
                                >
                                    {cartCount}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </motion.button>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
