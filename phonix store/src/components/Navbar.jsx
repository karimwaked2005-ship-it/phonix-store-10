import React, { useContext, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ShoppingCart, Menu, X, Shield, Cpu, Activity, User } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { SystemContext } from '../context/SystemContext';

const Navbar = ({ onCartClick }) => {
  const { cartCount } = useContext(CartContext);
  const { stats } = useContext(SystemContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/devices', label: 'Devices' },
    { path: '/pulse', label: 'Pulse' },
    { path: '/system', label: 'System' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-[#080b13]/85 backdrop-blur-md border-b border-cyan-500/20 shadow-[0_4px_30px_rgba(0,243,255,0.08)] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        
        {/* Brand Logo */}
        <NavLink 
          to="/" 
          className="flex items-center gap-2 font-['Space_Grotesk'] text-2xl font-black tracking-widest text-cyan-400 drop-shadow-[0_0_8px_rgba(0,243,255,0.5)] select-none"
          onClick={() => setMobileMenuOpen(false)}
        >
          <Shield className="w-6 h-6 animate-pulse" />
          <span>PHONIX</span>
        </NavLink>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `font-['Space_Grotesk'] tracking-tighter uppercase text-sm font-semibold transition-all duration-200 py-1 border-b-2 cursor-pointer ${
                  isActive
                    ? 'text-cyan-400 border-cyan-400 drop-shadow-[0_0_4px_rgba(0,243,255,0.3)]'
                    : 'text-slate-400 border-transparent hover:text-cyan-300 hover:border-cyan-500/30'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Action Widgets */}
        <div className="flex items-center gap-4 text-cyan-400">
          
          {/* System Latency Badge */}
          {stats.syncStatus && (
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 bg-cyan-950/40 border border-cyan-500/20 rounded font-data-mono text-[10px] text-cyan-400 select-none">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
              <span>SYNC_LATENCY: {stats.latency}ms</span>
            </div>
          )}

          {/* Cart Icon */}
          <button
            onClick={onCartClick}
            className="relative p-2 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 border border-transparent rounded transition-all cursor-pointer flex items-center justify-center"
            title="Open Cart"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary-container text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse shadow-[0_0_8px_#ff24e4]">
                {cartCount}
              </span>
            )}
          </button>

          {/* Account Profile Details */}
          <div className="group relative hidden sm:block">
            <button className="p-2 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 border border-transparent rounded transition-all flex items-center justify-center cursor-pointer">
              <User className="w-5 h-5" />
            </button>
            <div className="absolute right-0 mt-2 w-48 bg-slate-900/95 border border-cyan-500/30 p-4 text-xs text-slate-300 rounded shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <p className="font-bold text-cyan-400 mb-1 border-b border-cyan-500/20 pb-1">OPERATOR CORE</p>
              <p className="text-[10px] font-data-mono mb-2 text-slate-500">ID: KW_OPERATOR_V1</p>
              <div className="space-y-1">
                <p>Status: <span className="text-green-400">Online</span></p>
                <p>Level: <span className="text-magenta-500 font-bold">Admin</span></p>
              </div>
            </div>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 rounded transition-all cursor-pointer flex items-center justify-center"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Sidebar Dropdown menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a0d17]/95 border-b border-cyan-500/20 backdrop-blur-md px-6 py-4 space-y-3 shadow-2xl animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block font-['Space_Grotesk'] tracking-tighter uppercase text-sm py-2 px-3 border-l-2 ${
                  isActive
                    ? 'text-cyan-400 border-cyan-400 bg-cyan-500/5'
                    : 'text-slate-400 border-transparent hover:text-cyan-300 hover:border-cyan-500/20 hover:bg-cyan-500/5'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {/* Latency meter for mobile */}
          {stats.syncStatus && (
            <div className="flex items-center gap-2 py-2 px-3 bg-cyan-950/20 border border-cyan-500/10 rounded font-data-mono text-[10px] text-cyan-400">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
              <span>SYNC_LATENCY: {stats.latency}ms</span>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
