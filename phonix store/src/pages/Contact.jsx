import React, { useContext, useState } from 'react';
import { Send, Terminal, ShieldAlert, Check, Loader2, Sparkles } from 'lucide-react';
import { SystemContext } from '../context/SystemContext';

const Contact = () => {
  const { addLog } = useContext(SystemContext);
  const [formData, setFormData] = useState({ userId: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sendState, setSendState] = useState('idle'); // idle -> sending -> success
  const [transmissionLogs, setTransmissionLogs] = useState([]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const addTransmissionLog = (msg, delay) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setTransmissionLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
        resolve();
      }, delay);
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    // Basic Validation
    const nextErrors = {};
    if (!formData.userId.trim()) {
      nextErrors.userId = 'USER_IDENTIFICATION_REQUIRED';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'EMAIL_ADDRESS_REQUIRED';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      nextErrors.email = 'INVALID_ENCRYPTED_EMAIL_FORMAT';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'MESSAGE_PAYLOAD_REQUIRED';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      addLog("CONTACT: Submission rejected due to invalid parameters.");
      return;
    }

    setSendState('sending');
    setTransmissionLogs([]);

    // Simulate Transmission Terminal sequences
    await addTransmissionLog("INIT: Opening secure routing tunnel...", 200);
    await addTransmissionLog("IP_RESOLVE: Route mapping secured via satellite node 0xEF92...", 400);
    await addTransmissionLog("ENCRYPT: Packaging message payload via SHA-256...", 500);
    await addTransmissionLog("HANDSHAKE: Shuttling key exchanges to admin core...", 450);
    await addTransmissionLog("PAYLOAD: Dispersing encrypted packet frames...", 500);
    await addTransmissionLog("UPLINK: Broadcast complete. Stablizing wave nodes...", 400);
    await addTransmissionLog("SUCCESS: Secure transmission deposited in Karim Waked's lead core.", 300);

    setTimeout(() => {
      setSendState('success');
      addLog(`CONTACT: Message successfully transmitted from ${formData.userId}.`);
    }, 600);
  };

  const resetForm = () => {
    setFormData({ userId: '', email: '', message: '' });
    setSendState('idle');
    setTransmissionLogs([]);
  };

  return (
    <div className="relative overflow-hidden z-10 py-24 select-none min-h-screen">
      
      {/* Title */}
      <section className="text-center mb-16 px-6 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 bg-cyan-950/20 border border-cyan-500/20 rounded px-2.5 py-1 text-cyan-400 font-data-mono text-[10px] tracking-wider mb-3 uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Secure Operator Link Gateway</span>
        </div>
        <h1 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-black text-white uppercase tracking-wider">
          Contact_Portal
        </h1>
        <p className="text-slate-500 mt-2 text-xs sm:text-sm font-data-mono">
          SECURE_COMMUNICATION_PROTOCOL_ACTIVE // DIRECT_LINK_TO_SYSTEM_MAINTAINER
        </p>
      </section>

      {/* Main Panel Content */}
      <section className="max-w-3xl mx-auto px-6 z-10">
        <div className="bg-[#171b28]/60 backdrop-blur-sm rounded border border-cyan-500/20 overflow-hidden relative shadow-2xl">
          
          {/* Cyberpunk Scanlines */}
          <div className="absolute inset-0 scanline-overlay opacity-[0.08] pointer-events-none" />

          {sendState === 'idle' ? (
            /* Contact Form Inputs */
            <form onSubmit={handleFormSubmit} className="divide-y divide-cyan-500/10">
              
              <div className="grid grid-cols-1 md:grid-cols-2">
                
                {/* User ID Field */}
                <div className="p-6 sm:p-8 space-y-2 border-r border-cyan-500/10">
                  <label className="font-data-mono text-[10px] font-bold text-cyan-400 uppercase tracking-widest block">
                    Operator_ID
                  </label>
                  <input 
                    type="text" 
                    name="userId"
                    value={formData.userId}
                    onChange={handleInputChange}
                    placeholder="Enter identification code"
                    className="w-full bg-[#121625]/80 border-none border-b border-cyan-500/30 focus:border-cyan-400 focus:ring-0 text-slate-200 placeholder:text-slate-700 font-data-mono text-xs py-2 outline-none rounded-none"
                  />
                  {errors.userId && (
                    <span className="font-data-mono text-[9px] text-red-400 flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3" /> {errors.userId}
                    </span>
                  )}
                </div>

                {/* Email Address Field */}
                <div className="p-6 sm:p-8 space-y-2">
                  <label className="font-data-mono text-[10px] font-bold text-cyan-400 uppercase tracking-widest block">
                    Email_Address
                  </label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="operator@system.v1"
                    className="w-full bg-[#121625]/80 border-none border-b border-cyan-500/30 focus:border-cyan-400 focus:ring-0 text-slate-200 placeholder:text-slate-700 font-data-mono text-xs py-2 outline-none rounded-none"
                  />
                  {errors.email && (
                    <span className="font-data-mono text-[9px] text-red-400 flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3" /> {errors.email}
                    </span>
                  )}
                </div>

              </div>

              {/* Message Payload Field */}
              <div className="p-6 sm:p-8 space-y-2">
                <label className="font-data-mono text-[10px] font-bold text-cyan-400 uppercase tracking-widest block">
                  Transmission_Data_Payload
                </label>
                <textarea 
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Input message packets for transmission..."
                  className="w-full bg-[#121625]/80 border-none border-b border-cyan-500/30 focus:border-cyan-400 focus:ring-0 text-slate-200 placeholder:text-slate-700 font-data-mono text-xs py-2 resize-none outline-none rounded-none"
                />
                {errors.message && (
                  <span className="font-data-mono text-[9px] text-red-400 flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" /> {errors.message}
                  </span>
                )}
              </div>

              {/* Action trigger footer */}
              <div className="p-6 sm:p-8 bg-[#070a13] flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-[10px] text-slate-500 font-data-mono text-center sm:text-left leading-normal uppercase">
                  // SSL_CONNECTION_ENABLED // BROADCASTS_TO_MAIN_CORE
                </p>
                
                <button
                  type="submit"
                  className="bg-cyan-500 hover:bg-cyan-400 text-black px-10 py-3 font-['Space_Grotesk'] text-xs font-bold uppercase tracking-wider rounded transition-all duration-200 cursor-pointer shadow-[0_0_15px_rgba(0,243,255,0.4)] hover:shadow-[0_0_25px_rgba(0,243,255,0.6)] flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Transmission</span>
                </button>
              </div>

            </form>
          ) : sendState === 'sending' ? (
            /* Transmitting Live console logs */
            <div className="p-8 sm:p-12 space-y-6 flex flex-col justify-center min-h-[350px]">
              <div className="flex flex-col items-center text-center">
                <Loader2 className="w-10 h-10 text-cyan-400 animate-spin mb-3" />
                <h3 className="font-['Space_Grotesk'] text-slate-200 font-bold uppercase tracking-widest">
                  Transmitting_Waveform_Packets
                </h3>
                <p className="text-[10px] text-slate-500 font-data-mono mt-0.5">
                  HANDSHAKE_STRIKE_KEY: {Math.random().toString(16).substr(2, 8).toUpperCase()}
                </p>
              </div>
              
              <div className="bg-slate-950 p-5 border border-cyan-500/20 rounded font-data-mono text-[10px] text-cyan-300 space-y-1.5 h-44 overflow-y-auto shadow-inner leading-relaxed">
                {transmissionLogs.map((log, idx) => (
                  <div key={idx} className="border-b border-cyan-950/20 pb-0.5">
                    {log}
                  </div>
                ))}
                <div className="w-1.5 h-3 bg-cyan-400 animate-pulse inline-block" />
              </div>
            </div>
          ) : (
            /* Success confirmation screen */
            <div className="p-8 sm:p-12 flex flex-col items-center justify-center text-center space-y-6 min-h-[350px] animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-400 rounded-full flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(0,243,255,0.3)]">
                <Check className="w-9 h-9" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-['Space_Grotesk'] text-xl font-bold uppercase tracking-widest text-cyan-400">
                  Payload_Transmitted
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                  Your transmission packet has stabilized. Message routing resolved directly to the terminal directory database. Maintain secure link channels.
                </p>
                <p className="text-[10px] font-data-mono text-slate-600 mt-2">
                  SECURE_GATEWAY_NODE: BROADCAST_STABLE
                </p>
              </div>
              
              <button
                onClick={resetForm}
                className="bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-2.5 font-['Space_Grotesk'] text-xs font-bold uppercase tracking-wider rounded transition-all cursor-pointer shadow-[0_0_10px_rgba(0,243,255,0.4)]"
              >
                Reset Transmit Channel
              </button>
            </div>
          )}

        </div>
      </section>

    </div>
  );
};

export default Contact;
