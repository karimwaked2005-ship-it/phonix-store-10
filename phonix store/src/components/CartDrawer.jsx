import React, { useContext, useState } from 'react';
import { X, Minus, Plus, Trash2, ShieldCheck, Cpu, Terminal, Loader2 } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useContext(CartContext);
  const [checkoutStep, setCheckoutStep] = useState('idle'); // idle -> processing -> success
  const [checkoutLogs, setCheckoutLogs] = useState([]);

  const addCheckoutLog = (msg, delay) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setCheckoutLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
        resolve();
      }, delay);
    });
  };

  const handleCheckout = async () => {
    setCheckoutStep('processing');
    setCheckoutLogs([]);

    await addCheckoutLog("CHECKOUT: Initializing purchase sequence...", 200);
    await addCheckoutLog("NET_LINK: Syncing quantum authorization tokens...", 500);
    await addCheckoutLog(`LEDGER: Transferring $${cartTotal.toLocaleString()}.00 credits...`, 600);
    await addCheckoutLog("ENCRYPT: Applying security layer v9 handshake...", 400);
    await addCheckoutLog("TRANSMISSION: Broadcasting data block payload...", 500);
    await addCheckoutLog("DEVICES: Reserving physical hardware blocks...", 400);
    await addCheckoutLog("SUCCESS: Transaction complete. Waveform stabilized.", 300);

    setTimeout(() => {
      setCheckoutStep('success');
      clearCart();
    }, 600);
  };

  const resetCheckout = () => {
    setCheckoutStep('idle');
    setCheckoutLogs([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-body-md select-none">
      
      {/* Background Overlay Backdrop */}
      <div 
        className="absolute inset-0 bg-[#060810]/75 backdrop-blur-sm transition-opacity"
        onClick={resetCheckout}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-[#0f1320] border-l border-cyan-500/20 shadow-[0_0_30px_rgba(0,243,255,0.15)] flex flex-col relative">
          
          {/* Cyberpunk Scanline Overlays */}
          <div className="absolute inset-0 scanline-overlay opacity-10 pointer-events-none" />

          {/* Drawer Header */}
          <div className="px-6 py-5 border-b border-cyan-500/20 flex justify-between items-center bg-[#070a13] z-10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping" />
              <h2 className="font-['Space_Grotesk'] text-lg font-bold uppercase tracking-widest text-cyan-400">
                Purchase_Queue
              </h2>
            </div>
            <button 
              onClick={resetCheckout}
              className="text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 p-1.5 rounded transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body Container */}
          <div className="flex-1 overflow-y-auto px-6 py-4 z-10">
            {checkoutStep === 'idle' ? (
              cartItems.length === 0 ? (
                /* Empty state */
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-4">
                  <div className="w-16 h-16 border border-cyan-500/20 rounded-full flex items-center justify-center bg-cyan-950/20 text-cyan-500">
                    <Terminal className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-['Space_Grotesk'] text-slate-300 font-bold uppercase tracking-wide">
                      Queue Empty
                    </h3>
                    <p className="text-xs text-slate-500 font-data-mono mt-1">
                      NO_ACTIVE_TRANSMISSION_DATA
                    </p>
                  </div>
                </div>
              ) : (
                /* Cart Items List */
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div 
                      key={item.id}
                      className="bg-[#171b28] border border-cyan-500/20 p-4 rounded flex gap-4 items-center group hover:border-cyan-400/40 transition-all duration-200"
                    >
                      <div className="w-16 h-16 bg-slate-900 border border-cyan-950 rounded flex items-center justify-center p-2">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform" 
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-['Space_Grotesk'] text-sm font-bold uppercase tracking-tight text-slate-200 truncate">
                          {item.name}
                        </h4>
                        <p className="text-xs text-slate-500 font-data-mono mt-0.5 truncate">
                          {item.desc}
                        </p>
                        <div className="flex justify-between items-center mt-3">
                          <span className="font-data-mono text-cyan-400 text-sm font-semibold">
                            ${item.price.toLocaleString()}
                          </span>
                          
                          {/* Quantity adjustments */}
                          <div className="flex items-center border border-cyan-500/20 bg-slate-900 rounded">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1 text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/5 transition-all cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 text-xs text-slate-200 font-data-mono font-bold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1 text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/5 transition-all cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-slate-600 hover:text-red-400 p-1.5 transition-all cursor-pointer"
                        title="Remove Item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )
            ) : checkoutStep === 'processing' ? (
              /* Transaction Console Loader screen */
              <div className="h-full flex flex-col justify-center space-y-6">
                <div className="flex flex-col items-center text-center">
                  <Loader2 className="w-10 h-10 text-cyan-400 animate-spin mb-3" />
                  <h3 className="font-['Space_Grotesk'] text-slate-200 font-bold uppercase tracking-widest">
                    Transmitting_Payload
                  </h3>
                  <p className="text-[10px] text-slate-500 font-data-mono mt-0.5">
                    TRANSACTION_HASH: TX_{Math.random().toString(36).substr(2, 9).toUpperCase()}
                  </p>
                </div>
                
                {/* Console Log outputs */}
                <div className="bg-slate-950 p-4 border border-cyan-500/20 rounded font-data-mono text-[10px] text-cyan-300 space-y-1.5 h-48 overflow-y-auto shadow-inner">
                  {checkoutLogs.map((log, idx) => (
                    <div key={idx} className="leading-tight break-all border-b border-cyan-950/20 pb-0.5">
                      {log}
                    </div>
                  ))}
                  <div className="w-1.5 h-3 bg-cyan-400 animate-pulse inline-block" />
                </div>
              </div>
            ) : (
              /* Success confirmation Screen */
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-400 rounded-full flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(0,243,255,0.3)]">
                  <ShieldCheck className="w-9 h-9" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-['Space_Grotesk'] text-xl font-bold uppercase tracking-widest text-cyan-400">
                    Transmission_Success
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
                    Your hardware configuration allocation has been successfully secured. Check your physical grid interface for device shipping telemetry.
                  </p>
                  <p className="text-[10px] font-data-mono text-slate-600 mt-2">
                    STATUS_CODE: STABLE_MESH_COMPLETED
                  </p>
                </div>
                
                <button
                  onClick={resetCheckout}
                  className="bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-2.5 font-['Space_Grotesk'] text-xs font-bold uppercase tracking-wider rounded transition-all cursor-pointer shadow-[0_0_10px_rgba(0,243,255,0.4)]"
                >
                  Terminate Connection
                </button>
              </div>
            )}
          </div>

          {/* Drawer Footer Subtotal Actions */}
          {cartItems.length > 0 && checkoutStep === 'idle' && (
            <div className="px-6 py-6 border-t border-cyan-500/20 bg-[#070a13] space-y-4 z-10">
              <div className="flex justify-between text-slate-300 text-sm">
                <span className="font-['Space_Grotesk'] uppercase tracking-wider">Subtotal</span>
                <span className="font-data-mono text-cyan-400 font-bold text-base">
                  ${cartTotal.toLocaleString()}.00
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-data-mono leading-tight">
                // CRYPTO-STABILIZED PRICING INDEX // LATENCY-ZERO SHIELD ACTIVE
              </p>
              <button
                onClick={handleCheckout}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-black py-3 font-['Space_Grotesk'] text-xs font-bold uppercase tracking-widest rounded transition-all duration-200 cursor-pointer shadow-[0_0_15px_rgba(0,243,255,0.4)] hover:shadow-[0_0_25px_rgba(0,243,255,0.6)] flex items-center justify-center gap-2 active:scale-98"
              >
                <Cpu className="w-4 h-4 animate-spin-slow" />
                Initialize Purchase Sequence
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
