import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const form = useRef();
    const [isSent, setIsSent] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        // REPLACE THESE WITH YOUR ACTUAL EMAILJS KEYS
        const SERVICE_ID = 'service_v1zkqqj';
        const TEMPLATE_ID = 'template_k7i21dj';
        const PUBLIC_KEY = '-eXMWKXqOnSRCNsdL';

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then((result) => {
                console.log(result.text);
                setIsSent(true);
                setIsLoading(false);
                e.target.reset();
                setTimeout(() => setIsSent(false), 5000);
            }, (error) => {
                console.log(error.text);
                setError('Failed to send message. Please try again.');
                setIsLoading(false);
            });
    };

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen">
            <div className="container mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Get in <span className="text-gradient">Touch</span>
                    </h1>
                    <p className="text-xl text-gray-400">
                        Have questions? We'd love to hear from you.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-8"
                    >
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex items-start gap-4">
                            <div className="bg-neon-lime/20 p-3 rounded-full text-neon-lime">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">Visit Us</h3>
                                <p className="text-gray-400">GreenFields<br />Vaddeswaram, Vijayawada</p>
                            </div>
                        </div>

                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex items-start gap-4">
                            <div className="bg-neon-lime/20 p-3 rounded-full text-neon-lime">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">Call Us</h3>
                                <p className="text-gray-400">+91 9014999169<br />Mon-Fri: 9am - 6pm</p>
                            </div>
                        </div>

                        <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex items-start gap-4">
                            <div className="bg-neon-lime/20 p-3 rounded-full text-neon-lime">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
                                <p className="text-gray-400">bhanukamal389@gmail.com<br /></p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <form ref={form} onSubmit={handleSubmit} className="space-y-6 bg-white/5 p-8 rounded-2xl border border-white/5">
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Name</label>
                                <input
                                    required
                                    type="text"
                                    name="user_name"
                                    className="w-full px-4 py-3 rounded-lg bg-black/20 border border-white/10 focus:border-neon-lime focus:outline-none text-white transition-colors"
                                    placeholder="Your Name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Email</label>
                                <input
                                    required
                                    type="email"
                                    name="user_email"
                                    className="w-full px-4 py-3 rounded-lg bg-black/20 border border-white/10 focus:border-neon-lime focus:outline-none text-white transition-colors"
                                    placeholder="your@email.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">Message</label>
                                <textarea
                                    required
                                    rows="4"
                                    name="message"
                                    className="w-full px-4 py-3 rounded-lg bg-black/20 border border-white/10 focus:border-neon-lime focus:outline-none text-white transition-colors"
                                    placeholder="How can we help?"
                                />
                            </div>

                            {error && <p className="text-red-400 text-sm">{error}</p>}

                            <button
                                type="submit"
                                disabled={isLoading || isSent}
                                className="w-full py-4 bg-neon-lime text-deep-forest font-bold rounded-xl hover:shadow-[0_0_20px_rgba(163,255,18,0.3)] transition-all active:scale-95 disabled:opacity-50 flex justify-center items-center gap-2"
                            >
                                {isLoading ? (
                                    <>Sending... <Loader2 size={18} className="animate-spin" /></>
                                ) : isSent ? (
                                    'Message Sent!'
                                ) : (
                                    <>Send Message <Send size={18} /></>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
