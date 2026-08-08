import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { User, Package, LogOut, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = ({ user, onLogout, onCancelOrder, onCompleteOrder }) => {
    const navigate = useNavigate();

    if (!user) {
        navigate('/login');
        return null;
    }

    const handleLogout = () => {
        onLogout();
        navigate('/');
    };

    // Activities
    const activities = user.activities || [];

    // Analytics Calculation
    const stats = useMemo(() => {
        const completedOrders = activities.filter(a => a.status === 'Completed');
        const totalSpent = completedOrders.reduce((sum, order) => sum + (order.total || 0), 0);
        const totalOrders = completedOrders.length;
        const avgOrderValue = totalOrders > 0 ? totalSpent / totalOrders : 0;

        return { totalSpent, totalOrders, avgOrderValue };
    }, [activities]);

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                >
                    {/* Left Column: User Info */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 text-center sticky top-32">
                            <div className="w-24 h-24 bg-gradient-to-br from-neon-lime to-green-600 rounded-full mx-auto mb-4 flex items-center justify-center text-deep-forest font-bold text-3xl">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-1">{user.name}</h2>
                            <p className="text-gray-400 text-sm mb-6">{user.email}</p>

                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center justify-center gap-2 bg-red-500/10 text-red-400 py-2 rounded-xl hover:bg-red-500/20 transition-colors"
                            >
                                <LogOut size={18} />
                                Sign Out
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Analytics & History */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Analytics Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <p className="text-gray-400 text-sm mb-1">Total Spent</p>
                                <p className="text-2xl font-bold text-neon-lime">${stats.totalSpent.toFixed(2)}</p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <p className="text-gray-400 text-sm mb-1">Total Orders</p>
                                <p className="text-2xl font-bold text-white">{stats.totalOrders}</p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <p className="text-gray-400 text-sm mb-1">Avg. Order Value</p>
                                <p className="text-2xl font-bold text-blue-400">${stats.avgOrderValue.toFixed(2)}</p>
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                <Package className="text-neon-lime" />
                                Order History
                            </h3>

                            <div className="space-y-4">
                                {activities.length === 0 ? (
                                    <p className="text-gray-500 text-center py-4">No recent activity</p>
                                ) : (
                                    activities.map((activity) => (
                                        <div
                                            key={activity.id}
                                            className="bg-black/20 p-5 rounded-xl border border-white/5 hover:border-white/10 transition-colors"
                                        >
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-white/5 p-2 rounded-lg text-neon-lime">
                                                        <Calendar size={20} />
                                                    </div>
                                                    <div>
                                                        <p className="text-white font-bold text-lg">{activity.action}</p>
                                                        <p className="text-gray-500 text-sm">{activity.date}</p>
                                                    </div>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${activity.status === 'Completed' ? 'bg-green-500/10 text-green-400' :
                                                        activity.status === 'Processing' ? 'bg-blue-500/10 text-blue-400' :
                                                            activity.status === 'Cancelled' ? 'bg-red-500/10 text-red-400' :
                                                                'bg-yellow-500/10 text-yellow-400'
                                                    }`}>
                                                    {activity.status}
                                                </span>
                                            </div>

                                            {activity.items && (
                                                <div className="bg-white/5 rounded-lg p-3 mb-4">
                                                    <p className="text-xs text-gray-400 mb-2 uppercase tracking-wider">Items Ordered</p>
                                                    <ul className="space-y-1">
                                                        {activity.items.map((item, idx) => (
                                                            <li key={idx} className="text-sm text-gray-300 flex justify-between">
                                                                <span>{item.name} <span className="text-gray-500">x{item.quantity}</span></span>
                                                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                    <div className="border-t border-white/10 mt-2 pt-2 flex justify-between text-sm font-bold text-white">
                                                        <span>Total</span>
                                                        <span className="text-neon-lime">${activity.total?.toFixed(2)}</span>
                                                    </div>
                                                </div>
                                            )}

                                            {activity.status === 'Processing' && (
                                                <div className="flex justify-end gap-3">
                                                    <button
                                                        onClick={() => onCompleteOrder(activity.id)}
                                                        className="text-sm text-neon-lime hover:text-green-400 hover:bg-green-500/10 px-3 py-1.5 rounded-lg transition-colors"
                                                    >
                                                        Simulate Delivery
                                                    </button>
                                                    <button
                                                        onClick={() => onCancelOrder(activity.id)}
                                                        className="text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 px-3 py-1.5 rounded-lg transition-colors"
                                                    >
                                                        Cancel Order
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Profile;
