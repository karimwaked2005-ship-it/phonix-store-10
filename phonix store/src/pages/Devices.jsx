import React, { useContext, useState } from 'react';
import { ShoppingCart, Search, Filter, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { SystemContext } from '../context/SystemContext';

const Devices = () => {
  const { addToCart } = useContext(CartContext);
  const { addLog } = useContext(SystemContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [notification, setNotification] = useState(null);

  const devicesList = [
    {
      id: 'nova-9',
      name: 'Phonix Nova-9',
      category: 'ELITE',
      desc: 'Neural-Link capable with 16-core core processing unit.',
      price: 1299,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDri7gB44Y2hMGGWn9MknFmtgup4BL1khuB8x08a5wDjV8xDhStUFMpgE4o6KAqI926RM5JeXOaEiYLNiV-eq2ogpLPuzw66CViSpK8hHZztkTZ_IybZXKl6v0sEUvon0eGOJ4-JtnTS9W2kSGTW1fJBynDokqPFAd1OU0YglHXMgweMdiKPhvzpYZZ1EzNQQNHrfWXVpzJgC9qZ4aF4SOogxaPFj_sCVVtQbmLkJ7ERqj80UwmJA3cPXlmJHfY3_jwFmFhVh2ia9E',
      badge: 'ELITE_CLASS',
      glowClass: 'glow-border',
      colorCode: 'cyan',
    },
    {
      id: 'spectra',
      name: 'Phonix Spectra',
      category: 'QUANTUM',
      desc: 'Photon-display technology with 0ms visual latency.',
      price: 1549,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3tObapsl8nHJ9eysu08iBC7_03exdzLxJfS_DPoCY7wTp08NNHcALdHOZJUIumjrhHdE-TwCDWhX-DvOw_PIhKkFGuubw6ovjqEGehAr9H2AKJuD-ZrNcDUD8-V5p5r8FsRKitGjP-KARvAPyez4GjAsOLI_x1noWuvSWXhqBEu3uH5kW0IHaPXIRKWHokOVBZOLV3_csM0IW5k87TGB9E2ng6enbparcaiEQtIzL-YrbfUfuVRkZT1k-Ut_ToZ9fnVyc13ff2nA',
      badge: 'QUANTUM_SPEC',
      glowClass: 'glow-border-magenta',
      colorCode: 'magenta',
    },
    {
      id: 'titan-x',
      name: 'Phonix Titan-X',
      category: 'ELITE',
      desc: 'Indestructible carbon-fiber shell with thermal vision.',
      price: 1100,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmjqWdmqv4mhs48O6F8VNR5QFeaRkcYPRlNUpPZ6MDtGS9ioPLw9L9b5_5TNzRTVeiRlEkuSxQmhA4YJXIDIA1FG5dBcCo5MDbT9us1qRwCn4lppvq7jLAqyKgNkug8N-2TX7xYEDVGM77ViQlfNpM7khfr2C-Mu3dSQtjNxKp3yEuXmjyKKPN2IhEamIjvk5TXe7KoNQNAdqU1MI3-DUeP7UmBABhbEUZ28BMZ0NB3qHOtb4P-UAbvkeMnMYko-02UmKiQuE25LE',
      badge: 'ELITE_CLASS',
      glowClass: 'glow-border',
      colorCode: 'cyan',
    },
    {
      id: 'haptic-buds',
      name: 'Phonix Haptic Buds',
      category: 'ACCESSORIES',
      desc: '3D spatial haptic audio transducers with 4ms raw link latency.',
      price: 249,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmjqWdmqv4mhs48O6F8VNR5QFeaRkcYPRlNUpPZ6MDtGS9ioPLw9L9b5_5TNzRTVeiRlEkuSxQmhA4YJXIDIA1FG5dBcCo5MDbT9us1qRwCn4lppvq7jLAqyKgNkug8N-2TX7xYEDVGM77ViQlfNpM7khfr2C-Mu3dSQtjNxKp3yEuXmjyKKPN2IhEamIjvk5TXe7KoNQNAdqU1MI3-DUeP7UmBABhbEUZ28BMZ0NB3qHOtb4P-UAbvkeMnMYko-02UmKiQuE25LE',
      badge: 'ACCESSORY',
      glowClass: 'border border-slate-700/60 hover:border-green-500/40 shadow-md',
      colorCode: 'green',
    },
    {
      id: 'holo-band',
      name: 'Phonix Holo-Band',
      category: 'ACCESSORIES',
      desc: 'Holographic wrist band display syncing biometric statistics in real-time.',
      price: 189,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3tObapsl8nHJ9eysu08iBC7_03exdzLxJfS_DPoCY7wTp08NNHcALdHOZJUIumjrhHdE-TwCDWhX-DvOw_PIhKkFGuubw6ovjqEGehAr9H2AKJuD-ZrNcDUD8-V5p5r8FsRKitGjP-KARvAPyez4GjAsOLI_x1noWuvSWXhqBEu3uH5kW0IHaPXIRKWHokOVBZOLV3_csM0IW5k87TGB9E2ng6enbparcaiEQtIzL-YrbfUfuVRkZT1k-Ut_ToZ9fnVyc13ff2nA',
      badge: 'ACCESSORY',
      glowClass: 'border border-slate-700/60 hover:border-green-500/40 shadow-md',
      colorCode: 'green',
    },
    {
      id: 'solar-core',
      name: 'Phonix Solar Core',
      category: 'ACCESSORIES',
      desc: 'Micro-graphene photovoltaic battery pack for zero grid dependency.',
      price: 99,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDri7gB44Y2hMGGWn9MknFmtgup4BL1khuB8x08a5wDjV8xDhStUFMpgE4o6KAqI926RM5JeXOaEiYLNiV-eq2ogpLPuzw66CViSpK8hHZztkTZ_IybZXKl6v0sEUvon0eGOJ4-JtnTS9W2kSGTW1fJBynDokqPFAd1OU0YglHXMgweMdiKPhvzpYZZ1EzNQQNHrfWXVpzJgC9qZ4aF4SOogxaPFj_sCVVtQbmLkJ7ERqj80UwmJA3cPXlmJHfY3_jwFmFhVh2ia9E',
      badge: 'ACCESSORY',
      glowClass: 'border border-slate-700/60 hover:border-green-500/40 shadow-md',
      colorCode: 'green',
    }
  ];

  const handleAddToCart = (product) => {
    addToCart(product);
    addLog(`CART: Added ${product.name} to purchase queue.`);
    
    // Display visual feedback toast
    setNotification(`${product.name.toUpperCase()} SUCCESSFULLY QUEUED`);
    setTimeout(() => {
      setNotification(null);
    }, 2500);
  };

  // Filter & Search Logic
  const filteredDevices = devicesList.filter((device) => {
    const matchesSearch = device.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          device.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || device.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['ALL', 'ELITE', 'QUANTUM', 'ACCESSORIES'];

  return (
    <div className="relative overflow-hidden z-10 py-24 select-none min-h-screen">
      
      {/* Title */}
      <section className="text-center mb-16 px-6 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1 bg-cyan-950/20 border border-cyan-500/20 rounded px-2.5 py-1 text-cyan-400 font-data-mono text-[10px] tracking-wider mb-3 uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Active Quantum Hardware Terminal</span>
        </div>
        <h1 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-black text-white uppercase tracking-wider drop-shadow-md">
          Hardware_Catalog
        </h1>
        <p className="text-slate-500 mt-2 text-xs sm:text-sm leading-relaxed font-data-mono">
          SECURE_ENCRYPTION_LINK_ACTIVE // SELECT_DEVICES_FOR_SYNC_QUEUE
        </p>
      </section>

      {/* Floating Success Notification Toast */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0c101a] border-l-4 border-cyan-400 text-cyan-300 px-5 py-3 font-data-mono text-xs rounded shadow-[0_0_20px_rgba(0,243,255,0.2)] animate-in slide-in-from-bottom duration-300 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>{notification}</span>
        </div>
      )}

      {/* Search & Filters Controls Section */}
      <section className="max-w-6xl mx-auto px-6 mb-12 flex flex-col md:flex-row gap-4 items-center justify-between z-10">
        
        {/* Search Bar input */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
            <Search className="w-4 h-4" />
          </span>
          <input 
            type="text" 
            placeholder="Search active payload..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#121625] border border-cyan-500/20 focus:border-cyan-400 focus:ring-0 focus:shadow-[0_0_10px_rgba(0,243,255,0.1)] text-slate-200 placeholder:text-slate-600 pl-9 pr-4 py-2 text-xs font-data-mono rounded transition-all outline-none"
          />
        </div>

        {/* Categories toggles selector */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <span className="text-[10px] font-data-mono text-slate-500 mr-2 flex items-center gap-1 uppercase">
            <Filter className="w-3 h-3" /> Filter:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 font-data-mono text-[10px] font-bold uppercase rounded border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-[0_0_8px_rgba(0,243,255,0.1)]'
                  : 'bg-transparent border-slate-700/60 text-slate-400 hover:border-cyan-500/30 hover:text-cyan-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </section>

      {/* Catalog Grid View */}
      <section className="max-w-6xl mx-auto px-6 z-10">
        {filteredDevices.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-cyan-500/10 rounded">
            <p className="font-data-mono text-xs text-slate-500 uppercase tracking-widest">
              // NO_TELEMETRY_FOUND_FOR_QUERY //
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDevices.map((device) => (
              <div 
                key={device.id}
                className={`bg-[#171b28]/60 backdrop-blur-sm p-5 rounded relative overflow-hidden group transition-all duration-300 hover:translate-y-[-4px] flex flex-col ${device.glowClass}`}
              >
                
                {/* Top Corner Class Tag Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <span className={`font-data-mono text-[8px] border px-2 py-0.5 rounded font-bold uppercase ${
                    device.colorCode === 'magenta' 
                      ? 'border-magenta-500/40 text-magenta-400 bg-magenta-950/20'
                      : device.colorCode === 'green'
                      ? 'border-green-500/40 text-green-400 bg-green-950/20'
                      : 'border-cyan-500/40 text-cyan-400 bg-cyan-950/20'
                  }`}>
                    {device.badge}
                  </span>
                </div>

                {/* Device graphic visualizer */}
                <div className="w-full h-52 flex items-center justify-center mb-6 relative select-none">
                  <img 
                    src={device.image} 
                    alt={device.name} 
                    className="max-h-full max-w-[85%] object-contain group-hover:scale-[1.04] transition-transform duration-500 filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)]"
                  />
                </div>

                {/* Body details text info */}
                <div className="flex-grow">
                  <h3 className="font-['Space_Grotesk'] text-base font-bold text-slate-200 uppercase tracking-tight group-hover:text-cyan-300 transition-colors">
                    {device.name}
                  </h3>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                    {device.desc}
                  </p>
                </div>

                {/* Footer specs details and Cart trigger */}
                <div className="flex justify-between items-center mt-6 pt-4 border-t border-cyan-500/10 z-10">
                  <span className={`font-data-mono text-base font-bold ${
                    device.colorCode === 'magenta' 
                      ? 'text-magenta-400' 
                      : device.colorCode === 'green'
                      ? 'text-green-400'
                      : 'text-cyan-400'
                  }`}>
                    ${device.price.toLocaleString()}.00
                  </span>
                  
                  <button
                    onClick={() => handleAddToCart(device)}
                    className={`px-4 py-2 font-['Space_Grotesk'] text-[10px] font-bold uppercase tracking-wider rounded transition-all duration-200 flex items-center gap-1.5 cursor-pointer border ${
                      device.colorCode === 'magenta'
                        ? 'bg-magenta-500/10 hover:bg-magenta-500 border-magenta-500/30 text-magenta-400 hover:text-black hover:shadow-[0_0_10px_rgba(255,36,228,0.4)]'
                        : device.colorCode === 'green'
                        ? 'bg-green-500/10 hover:bg-green-500 border-green-500/30 text-green-400 hover:text-black hover:shadow-[0_0_10px_rgba(34,197,94,0.4)]'
                        : 'bg-cyan-500/10 hover:bg-cyan-500 border-cyan-500/30 text-cyan-400 hover:text-black hover:shadow-[0_0_10px_rgba(0,243,255,0.4)]'
                    }`}
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Purchase</span>
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
};

export default Devices;
