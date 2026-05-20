import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Sparkles, Zap, ChevronRight, HardDrive, Cpu, Camera, BatteryCharging, ShoppingCart } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { SystemContext } from '../context/SystemContext';

const Home = ({ onCartClick }) => {
  const { addToCart } = useContext(CartContext);
  const { stats, addLog } = useContext(SystemContext);
  const navigate = useNavigate();

  const previewDevices = [
    {
      id: 'nova-9',
      name: 'Phonix Nova-9',
      desc: 'Neural-Link capable with 16-core core processing unit.',
      price: 1299,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDri7gB44Y2hMGGWn9MknFmtgup4BL1khuB8x08a5wDjV8xDhStUFMpgE4o6KAqI926RM5JeXOaEiYLNiV-eq2ogpLPuzw66CViSpK8hHZztkTZ_IybZXKl6v0sEUvon0eGOJ4-JtnTS9W2kSGTW1fJBynDokqPFAd1OU0YglHXMgweMdiKPhvzpYZZ1EzNQQNHrfWXVpzJgC9qZ4aF4SOogxaPFj_sCVVtQbmLkJ7ERqj80UwmJA3cPXlmJHfY3_jwFmFhVh2ia9E',
      badge: 'ELITE_CLASS',
      glowClass: 'glow-border',
    },
    {
      id: 'spectra',
      name: 'Phonix Spectra',
      desc: 'Photon-display technology with 0ms visual latency.',
      price: 1549,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3tObapsl8nHJ9eysu08iBC7_03exdzLxJfS_DPoCY7wTp08NNHcALdHOZJUIumjrhHdE-TwCDWhX-DvOw_PIhKkFGuubw6ovjqEGehAr9H2AKJuD-ZrNcDUD8-V5p5r8FsRKitGjP-KARvAPyez4GjAsOLI_x1noWuvSWXhqBEu3uH5kW0IHaPXIRKWHokOVBZOLV3_csM0IW5k87TGB9E2ng6enbparcaiEQtIzL-YrbfUfuVRkZT1k-Ut_ToZ9fnVyc13ff2nA',
      badge: 'QUANTUM_SPEC',
      glowClass: 'glow-border-magenta',
    },
    {
      id: 'titan-x',
      name: 'Phonix Titan-X',
      desc: 'Indestructible carbon-fiber shell with thermal vision.',
      price: 1100,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmjqWdmqv4mhs48O6F8VNR5QFeaRkcYPRlNUpPZ6MDtGS9ioPLw9L9b5_5TNzRTVeiRlEkuSxQmhA4YJXIDIA1FG5dBcCo5MDbT9us1qRwCn4lppvq7jLAqyKgNkug8N-2TX7xYEDVGM77ViQlfNpM7khfr2C-Mu3dSQtjNxKp3yEuXmjyKKPN2IhEamIjvk5TXe7KoNQNAdqU1MI3-DUeP7UmBABhbEUZ28BMZ0NB3qHOtb4P-UAbvkeMnMYko-02UmKiQuE25LE',
      badge: 'ELITE_CLASS',
      glowClass: 'glow-border',
    }
  ];

  const handlePurchaseClick = (device) => {
    addToCart(device);
    addLog(`CART: Added ${device.name} directly from Home preview.`);
    onCartClick();
  };

  return (
    <div className="relative overflow-hidden z-10 select-none">
      
      {/* Hero Section */}
      <section className="min-h-screen pt-24 pb-12 flex items-center bg-[#070a13]/30">
        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          
          {/* Left Text */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 border border-cyan-500/30 px-3.5 py-1.5 bg-cyan-950/20 rounded">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-ping" />
              <span className="font-data-mono text-cyan-400 text-xs tracking-widest uppercase">
                System Online: v2.0.4
              </span>
            </div>
            
            <h1 className="font-['Space_Grotesk'] text-4xl sm:text-6xl font-black text-white uppercase tracking-tighter leading-none">
              Next-Gen <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-magenta-500 filter drop-shadow-[0_0_15px_rgba(0,243,255,0.4)]">
                PHONIX CORE
              </span>
            </h1>
            
            <p className="text-slate-400 max-w-lg text-sm sm:text-base leading-relaxed">
              Experience the quantum leap in mobile synchronization. PHONIX CORE provides unparalleled processing power fused with neural-haptic feedback. Operating at absolute frequency.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => navigate('/devices')}
                className="bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-3.5 font-['Space_Grotesk'] text-xs font-bold tracking-widest uppercase rounded shadow-[0_0_15px_rgba(0,243,255,0.4)] hover:shadow-[0_0_25px_rgba(0,243,255,0.6)] hover:scale-103 active:scale-97 transition-all cursor-pointer border-none"
              >
                Initialize Catalog
              </button>
              <button 
                onClick={() => navigate('/system')}
                className="border border-cyan-500/40 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 px-8 py-3.5 font-['Space_Grotesk'] text-xs font-bold tracking-widest uppercase rounded hover:scale-103 active:scale-97 transition-all cursor-pointer"
              >
                Technical Specs
              </button>
            </div>
          </div>

          {/* Right Floating Device */}
          <div className="relative flex justify-center py-8">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-magenta-500/10 blur-[120px] opacity-35" />
            <img 
              className="w-full max-w-md object-contain z-10 drop-shadow-[0_0_35px_rgba(0,243,255,0.45)] hover:scale-[1.02] transition-transform duration-700 animate-float" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsRqpsHuWKyTRhqh9Vdu0duGyw6EDPJkgJPoA3pVsmX-jnEb-eQEc2TYekBZ4IoS4JID8IFSbXewEUPo-bDi-I0niJXNYh8eGn26xi6gYW9blpLJTkoxQZfmEofR_L7IFu_p8s9bOeZcID3sKbSYwKpOiKMzI4dH3TIJAsODL63SN8zr-pQTxvH2FhySxQ45dzRckyW-v0ysPa7Qs-2kpGbufVDZm4rMsQ6FNON7UADyJ2ibWbXFrF2iof2vi3tLy-D6nQbDd3er8"
              alt="Futuristic phone visual"
            />
          </div>

        </div>
      </section>

      {/* Features Bar */}
      <section className="border-y border-cyan-500/10 bg-[#070a13]/60 backdrop-blur-sm py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="flex gap-4 items-center border-l-2 border-cyan-500/50 pl-6 group">
            <div className="p-3 bg-cyan-950/40 border border-cyan-500/20 rounded group-hover:border-cyan-400 transition-all duration-300 text-cyan-400">
              <Zap className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="font-['Space_Grotesk'] text-slate-200 text-sm font-bold uppercase tracking-widest">
                Optimized Price
              </h3>
              <p className="text-[10px] font-data-mono text-slate-500 mt-1">
                CREDIT_VALUE_STABILIZED
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-center border-l-2 border-cyan-500/50 pl-6 group">
            <div className="p-3 bg-cyan-950/40 border border-cyan-500/20 rounded group-hover:border-cyan-400 transition-all duration-300 text-cyan-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-['Space_Grotesk'] text-slate-200 text-sm font-bold uppercase tracking-widest">
                Warp Delivery
              </h3>
              <p className="text-[10px] font-data-mono text-slate-500 mt-1">
                LATENCY_ZERO_GLOBAL
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-center border-l-2 border-cyan-500/50 pl-6 group">
            <div className="p-3 bg-cyan-950/40 border border-cyan-500/20 rounded group-hover:border-cyan-400 transition-all duration-300 text-cyan-400">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-['Space_Grotesk'] text-slate-200 text-sm font-bold uppercase tracking-widest">
                Core Defense
              </h3>
              <p className="text-[10px] font-data-mono text-slate-500 mt-1">
                ENCRYPTION_LEVEL_9_ACTIVE
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Active Inventory Preview */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-16 border-b border-cyan-500/10 pb-4 gap-4">
          <div>
            <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              Active_Inventory
            </h2>
            <p className="font-data-mono text-cyan-400 text-xs mt-1">
              FILTER: ALL_CATEGORIES // PREVIEWING_CORE_HARDWARE
            </p>
          </div>
          <button 
            onClick={() => navigate('/devices')}
            className="font-data-mono text-xs text-cyan-400 flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
          >
            BROWSE_ALL_DEVICES <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {previewDevices.map((device) => (
            <div 
              key={device.id}
              className={`bg-[#171b28]/60 backdrop-blur-sm p-6 flex flex-col rounded relative overflow-hidden group transition-all duration-300 hover:translate-y-[-4px] ${device.glowClass}`}
            >
              
              {/* Card Top Right Badge */}
              <div className="absolute top-4 right-4">
                <span className={`font-data-mono text-[9px] border px-2 py-0.5 rounded font-bold uppercase ${
                  device.id === 'spectra' 
                    ? 'border-magenta-500/40 text-magenta-400 bg-magenta-950/20'
                    : 'border-cyan-500/40 text-cyan-400 bg-cyan-950/20'
                }`}>
                  {device.badge}
                </span>
              </div>

              {/* Product Visual */}
              <div className="w-full h-60 flex items-center justify-center mb-8 relative">
                <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#0f1320]/20 pointer-events-none" />
                <img 
                  className="w-full h-full object-contain group-hover:scale-[1.05] transition-transform duration-500 filter drop-shadow-[0_4px_15px_rgba(0,243,255,0.1)]" 
                  src={device.image} 
                  alt={device.name}
                />
              </div>

              {/* Product info */}
              <h4 className="font-['Space_Grotesk'] text-lg font-bold text-slate-200 uppercase tracking-tight">
                {device.name}
              </h4>
              <p className="text-slate-400 text-xs mt-2 leading-relaxed flex-grow">
                {device.desc}
              </p>

              {/* Card Footer Actions */}
              <div className="flex justify-between items-center pt-5 mt-6 border-t border-cyan-500/10 z-10">
                <span className="font-data-mono text-cyan-400 text-lg font-bold">
                  ${device.price.toLocaleString()}.00
                </span>
                <button 
                  onClick={() => handlePurchaseClick(device)}
                  className="bg-cyan-500/10 hover:bg-cyan-500 text-cyan-400 hover:text-black border border-cyan-500/30 hover:border-cyan-400 p-2.5 rounded transition-all duration-200 cursor-pointer flex items-center justify-center hover:shadow-[0_0_10px_rgba(0,243,255,0.4)]"
                  title="Add to Purchase Queue"
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* System Specifications / Architecture Section */}
      <section className="bg-black/50 border-y border-cyan-500/10 py-24 relative overflow-hidden">
        <div className="absolute inset-0 scanline-overlay opacity-5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Tech Spec Grid details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#171b28]/80 p-5 rounded border-l-4 border-cyan-400 shadow-lg">
              <div className="flex items-center gap-2 mb-1">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <h5 className="font-data-mono text-[10px] text-cyan-400 uppercase font-bold">Core_Architecture</h5>
              </div>
              <p className="font-data-mono text-xs text-slate-300 font-semibold">6nm Phonix-V1 Neural Engine</p>
            </div>

            <div className="bg-[#171b28]/80 p-5 rounded border-l-4 border-cyan-400 shadow-lg">
              <div className="flex items-center gap-2 mb-1">
                <HardDrive className="w-4 h-4 text-cyan-400" />
                <h5 className="font-data-mono text-[10px] text-cyan-400 uppercase font-bold">Pulse_Frequency</h5>
              </div>
              <p className="font-data-mono text-xs text-slate-300 font-semibold">144Hz Adaptive Refresh</p>
            </div>

            <div className="bg-[#171b28]/80 p-5 rounded border-l-4 border-cyan-400 shadow-lg">
              <div className="flex items-center gap-2 mb-1">
                <Camera className="w-4 h-4 text-cyan-400" />
                <h5 className="font-data-mono text-[10px] text-cyan-400 uppercase font-bold">Optical_Array</h5>
              </div>
              <p className="font-data-mono text-xs text-slate-300 font-semibold">200MP Triple-Lens Matrix</p>
            </div>

            <div className="bg-[#171b28]/80 p-5 rounded border-l-4 border-cyan-400 shadow-lg">
              <div className="flex items-center gap-2 mb-1">
                <BatteryCharging className="w-4 h-4 text-cyan-400" />
                <h5 className="font-data-mono text-[10px] text-cyan-400 uppercase font-bold">Energy_Core</h5>
              </div>
              <p className="font-data-mono text-xs text-slate-300 font-semibold">Graphene-Ion {stats.overdriveMode ? '8000mAh Overdrive' : '6000mAh Stable'}</p>
            </div>
          </div>

          {/* Specifications Text */}
          <div className="space-y-6">
            <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              System_Specifications
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              At PHONIX, we don't just build phones; we engineer mobile workstations. Our architecture is designed for extreme multi-tasking, high-fidelity rendering, and encrypted data sovereignty.
            </p>
            
            <div className="space-y-3 pt-2 font-data-mono text-xs uppercase text-slate-300">
              <div className="flex items-center gap-3.5 py-1 px-2.5 bg-[#171b28]/40 border border-cyan-500/10 rounded max-w-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f3ff]" />
                <span>Open_Source Terminal Access</span>
              </div>
              <div className="flex items-center gap-3.5 py-1 px-2.5 bg-[#171b28]/40 border border-cyan-500/10 rounded max-w-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f3ff]" />
                <span>Direct Satellite Uplink v2</span>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
