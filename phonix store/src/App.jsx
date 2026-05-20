import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { SystemProvider } from './context/SystemContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import FuturisticBackground from './components/FuturisticBackground';

// Pages
import Home from './pages/Home';
import Devices from './pages/Devices';
import Pulse from './pages/Pulse';
import System from './pages/System';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <SystemProvider>
      <CartProvider>
        <div className="relative min-h-screen flex flex-col text-slate-100 selection:bg-cyan-500 selection:text-black">
          
          {/* Animated Matrix/Grid Canvas background backdrop */}
          <FuturisticBackground />

          {/* Top Glassmorphism Navigation Bar */}
          <Navbar onCartClick={() => setIsCartOpen(true)} />

          {/* Sliding Sidebar Shopping Cart Drawer */}
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

          {/* Main Page Viewport with Page Routes */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home onCartClick={() => setIsCartOpen(true)} />} />
              <Route path="/devices" element={<Devices />} />
              <Route path="/pulse" element={<Pulse />} />
              <Route path="/system" element={<System />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>

          {/* Telemetry Clock System Footer */}
          <Footer />

        </div>
      </CartProvider>
    </SystemProvider>
  );
}

export default App;
