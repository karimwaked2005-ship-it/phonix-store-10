import React, { useEffect, useState } from 'react';
import { Terminal, Shield, HelpCircle } from 'lucide-react';

const Footer = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="bg-black/80 border-t border-cyan-500/20 backdrop-blur-md relative z-10 py-10 mt-16 font-body-md select-none">
      
      {/* Laser horizontal visual highlight line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Left Side: Brand tag and Operator info */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-['Space_Grotesk'] font-black text-cyan-500 text-lg tracking-wider">
              Karim_Waked_CORE.V1
            </span>
            <span className="bg-cyan-950 text-cyan-400 text-[8px] font-data-mono px-1.5 py-0.5 rounded border border-cyan-400/30">
              STATUS: STABLE
            </span>
          </div>
          <p className="font-data-mono text-[10px] text-slate-500 leading-relaxed max-w-sm">
            Operating system maintained and engineered by Karim Waked. Built using React.js, Tailwind CSS, and telemetry mesh network architectures.
          </p>
        </div>

        {/* Right Side: Telemetry status and Clock */}
        <div className="flex flex-col md:items-end gap-3 font-data-mono text-[10px] text-slate-400">
          <div className="flex flex-wrap gap-4 md:justify-end">
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-cyan-400" />
              <span>CORE_ENCRYPTION_L9</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-magenta-500" />
              <span>TERMINAL_SOCKET_OPEN</span>
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <span>SYS_TIME:</span>
            <span className="text-cyan-400 font-bold bg-[#0d1017] border border-cyan-500/20 px-2 py-0.5 rounded font-mono shadow-[0_0_8px_rgba(0,243,255,0.08)]">
              {time}
            </span>
          </div>
          <p className="text-[9px] text-slate-600 mt-1">
            © {new Date().getFullYear()} PHONIX CORE SYSTEMS. ALL WAVEFORMS SECURED.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
