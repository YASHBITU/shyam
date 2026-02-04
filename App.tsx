
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CollectionSection from './components/CollectionSection';
import ProductGrid from './components/ProductGrid';
import StorySection from './components/StorySection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import QuickView from './components/QuickView';
import CollectionsPage from './pages/CollectionsPage';
import BespokePage from './pages/BespokePage';
import BridalPage from './pages/BridalPage';
import HeritagePage from './pages/HeritagePage';
import StoryPage from './pages/StoryPage';
import { AppView, Product, CartItem } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);

  // View switch logic
  const renderView = () => {
    switch (currentView) {
      case 'collections': return <CollectionsPage onAddToCart={addToCart} onQuickView={setActiveProduct} />;
      case 'bespoke': return <BespokePage />;
      case 'bridal': return <BridalPage onAddToCart={addToCart} />;
      case 'heritage': return <HeritagePage />;
      case 'story': return <StoryPage />;
      default: return (
        <>
          <Hero setView={setCurrentView} />
          <div className="relative z-10">
            <CollectionSection setView={setCurrentView} />
            <section className="py-20 flex flex-col items-center">
              <div className="h-[100px] w-[1px] bg-gradient-to-b from-[#D4AF37] to-transparent mb-10" />
              <p className="text-[10px] uppercase tracking-[0.8em] text-[#D4AF37] font-medium">Curated Elegance</p>
            </section>
            <ProductGrid onAddToCart={addToCart} onQuickView={setActiveProduct} />
            <StorySection />
          </div>
        </>
      );
    }
  };

  return (
    <div className="relative bg-[#050505] min-h-screen text-white selection:bg-[#D4AF37] selection:text-black">
      <Navbar 
        currentView={currentView} 
        setView={setCurrentView} 
        cartCount={cartCount} 
        onOpenCart={() => setIsCartOpen(true)} 
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        >
          {renderView()}
        </motion.div>
      </AnimatePresence>

      <Footer setView={setCurrentView} />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart} 
        total={cartTotal}
        onRemove={removeFromCart}
        onUpdateQty={updateQuantity}
      />

      <QuickView 
        product={activeProduct} 
        onClose={() => setActiveProduct(null)} 
        onAddToCart={(p) => {
          addToCart(p);
          setActiveProduct(null);
        }}
      />
      
      {/* Global Grain & Ambient Overlay */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[150] opacity-10 grain-overlay"></div>
    </div>
  );
};

export default App;
