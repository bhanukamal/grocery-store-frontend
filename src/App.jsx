import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CartSidebar from './components/CartSidebar';
import Toast from './components/Toast';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [toastMessage, setToastMessage] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);

  // Auth State
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (user) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    showToast(`Welcome back, ${user.name}!`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    showToast('Logged out successfully');
  };

  const showToast = (message) => {
    setToastMessage(message);
    setIsToastVisible(true);
  };

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
    showToast(`Added ${product.name} to cart`);
  };

  const updateQuantity = (id, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(1, (item.quantity || 1) + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCartItems([]);

  const addActivity = (activity) => {
    if (!currentUser) return;

    const updatedUser = {
      ...currentUser,
      activities: [activity, ...(currentUser.activities || [])]
    };

    setCurrentUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    // Update in users array
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map(u => u.email === currentUser.email ? updatedUser : u);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  const handleCheckout = () => {
    if (currentUser) {
      const total = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
      addActivity({
        id: Date.now(),
        action: 'Placed an order',
        date: new Date().toLocaleDateString(),
        status: 'Processing',
        items: [...cartItems],
        total: total
      });
    }
    clearCart();
    showToast('Order placed successfully!');
  };

  const cancelOrder = (activityId) => {
    if (!currentUser) return;

    const updatedActivities = currentUser.activities.map(activity =>
      activity.id === activityId
        ? { ...activity, status: 'Cancelled', action: 'Order Cancelled' }
        : activity
    );

    const updatedUser = { ...currentUser, activities: updatedActivities };
    setCurrentUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map(u => u.email === currentUser.email ? updatedUser : u);
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    showToast('Order cancelled successfully');
  };

  const completeOrder = (activityId) => {
    if (!currentUser) return;

    const updatedActivities = currentUser.activities.map(activity =>
      activity.id === activityId
        ? { ...activity, status: 'Completed', action: 'Order Delivered' }
        : activity
    );

    const updatedUser = { ...currentUser, activities: updatedActivities };
    setCurrentUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map(u => u.email === currentUser.email ? updatedUser : u);
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    showToast('Order delivered successfully');
  };

  return (
    <Router>
      <div className="min-h-screen bg-deep-forest text-white selection:bg-neon-lime selection:text-deep-forest">
        <Navbar
          cartCount={cartItems.length}
          onOpenCart={() => setIsCartOpen(true)}
          currentUser={currentUser}
          onLogout={handleLogout}
        />

        <CartSidebar
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onRemoveItem={removeFromCart}
          onUpdateQuantity={updateQuantity}
          onClearCart={clearCart}
          onCheckout={handleCheckout}
        />

        <Toast
          message={toastMessage}
          isVisible={isToastVisible}
          onClose={() => setIsToastVisible(false)}
        />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products addToCart={addToCart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
          <Route path="/profile" element={<Profile user={currentUser} onLogout={handleLogout} onCancelOrder={cancelOrder} onCompleteOrder={completeOrder} />} />
        </Routes>

        <footer className="py-10 border-t border-white/10 mt-20 glass relative z-10">
          <div className="container mx-auto px-6 text-center text-gray-500">
            <p>&copy; 2024 FreshGrocer. Built with React & Tailwind.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
