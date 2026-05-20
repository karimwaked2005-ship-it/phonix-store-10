import React, { useContext } from 'react';
import { Cpu, ShieldAlert, Satellite, Terminal, Sliders, Info, Zap } from 'lucide-react';
import { SystemContext } from '../context/SystemContext';

const System = () => {
  const { stats, logs, toggleUplink, setSecurityLevel, setCpuLoad } = useContext(SystemContext);

  const getSecurityBadgeColor = () => {
    if (stats.securityLevel >= 7) return 'text-green-400 border-green-500/30 bg-green-950/20';
    if (stats.securityLevel >= 4) return 'text-yellow-400 border-yellow-500/30 bg-yellow-950/20';
    return 'text-red-400 border-red-500/30 bg-red-950/20 animate-pulse';
  };

  const getRotationSpeed = () => {
    // Rotation speed based on CPU load (lower cpu = slower rotation)
    const baseVal = 12;
    const loadFactor = stats.cpuLoad / 100;
    return `${Math.max(1, baseVal - loadFactor * 11)}s`;
  };

  return (
    <div className="relative overflow-hidden z-10 py-24 select-none min-h-screen">
      
      {/* Title */}
      <section className="text-center mb-16 px-6 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 bg-cyan-950/20 border border-cyan-500/20 rounded px-2.5 py-1 text-cyan-400 font-data-mono text-[10px] tracking-wider mb-3 uppercase">
          <Cpu className="w-3.5 h-3.5 animate-spin-slow" />
          <span>System Architecture Telemetry</span>
        </div>
        <h1 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-black text-white uppercase tracking-wider">
          System_Core
        </h1>
        <p className="text-slate-500 mt-2 text-xs sm:text-sm font-data-mono">
          MONITOR_HARDWARE_INDEX // SATELLITE_UPLINK_COMMUNICATION_CHANNELS
        </p>
      </section>

      {/* Grid Layout Dashboard Panels */}
      <section className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8 z-10">
        
        {/* Left Column: CPU Loader ring dial and sliders */}
        <div className="bg-[#171b28]/60 backdrop-blur-sm p-6 rounded border border-cyan-500/20 flex flex-col justify-between items-center text-center min-h-[380px]">
          
          <div className="w-full flex justify-between items-center mb-4">
            <span className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-widest text-slate-300">
              Core_Frequency
            </span>
            <span className="font-data-mono text-[9px] text-slate-500">
              MODULE: NEURAL_ENGINE
            </span>
          </div>

          {/* Animated CPU Dial Ring */}
          <div className="relative w-44 h-44 flex items-center justify-center my-6">
            
            {/* Spinning glowing border */}
            <div 
              style={{ animationDuration: getRotationSpeed() }}
              className="absolute inset-0 rounded-full border-4 border-dashed border-cyan-500/30 border-t-cyan-400 border-b-magenta-500 animate-spin shadow-[0_0_15px_rgba(0,243,255,0.1)]" 
            />

            {/* Inner statistics value */}
            <div className="z-10 flex flex-col items-center">
              <span className="font-data-mono text-3xl font-black text-white">
                {stats.cpuLoad}%
              </span>
              <span className="font-data-mono text-[9px] text-slate-500 uppercase mt-1">
                LOAD_VALUE
              </span>
            </div>

            {/* Simulated core sparks when load is high */}
            {stats.cpuLoad > 75 && (
              <span className="absolute -top-1 w-2.5 h-2.5 bg-magenta-500 rounded-full animate-ping shadow-[0_0_10px_#ff24e4]" />
            )}
          </div>

          {/* Core CPU Slider Regulator */}
          <div className="w-full space-y-3 mt-4">
            <div className="flex justify-between items-center text-xs">
              <span className="font-data-mono text-slate-500 flex items-center gap-1">
                <Sliders className="w-3.5 h-3.5" /> Adjust Load:
              </span>
              <span className="font-data-mono text-cyan-400 font-bold">
                {stats.cpuLoad > 80 ? 'CRITICAL_BOOST' : 'STABLE_CORE'}
              </span>
            </div>
            
            <input 
              type="range" 
              min="5" 
              max="100" 
              value={stats.cpuLoad}
              onChange={(e) => setCpuLoad(parseInt(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-900 border-none h-1 cursor-pointer rounded"
            />
          </div>

        </div>

        {/* Center Column: Satellite Uplink Simulator & Security settings */}
        <div className="space-y-6">
          
          {/* Security layer setting selector */}
          <div className="bg-[#171b28]/60 backdrop-blur-sm p-6 rounded border border-cyan-500/20 space-y-5">
            <h3 className="font-['Space_Grotesk'] text-sm font-bold uppercase tracking-widest text-slate-200 border-b border-cyan-500/10 pb-3 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-cyan-400" />
              <span>Encryption_Index</span>
            </h3>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-200 font-bold uppercase">Security Level</p>
                <p className="text-[10px] text-slate-500 font-data-mono">Active security firewall degree</p>
              </div>
              
              <span className={`font-data-mono text-xs font-bold border px-2 py-0.5 rounded ${getSecurityBadgeColor()}`}>
                LEVEL_{stats.securityLevel}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[3, 6, 9].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSecurityLevel(lvl)}
                  className={`py-1.5 font-data-mono text-xs font-bold rounded border transition-all cursor-pointer ${
                    stats.securityLevel === lvl
                      ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400'
                      : 'border-slate-700/60 bg-transparent text-slate-500 hover:border-cyan-500/30 hover:text-cyan-300'
                  }`}
                >
                  Level {lvl}
                </button>
              ))}
            </div>

          </div>

          {/* Satellite active link setting */}
          <div className="bg-[#171b28]/60 backdrop-blur-sm p-6 rounded border border-cyan-500/20 space-y-4">
            <h3 className="font-['Space_Grotesk'] text-sm font-bold uppercase tracking-widest text-slate-200 border-b border-cyan-500/10 pb-3 flex items-center gap-1.5">
              <Satellite className="w-4 h-4 text-cyan-400" />
              <span>Satellite_Network</span>
            </h3>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-200 font-bold uppercase">Uplink Gateway</p>
                <p className="text-[10px] text-slate-500 font-data-mono">Global direct network uplink v2</p>
              </div>
              
              <button
                onClick={toggleUplink}
                className={`px-4 py-1.5 font-data-mono text-xs font-bold uppercase rounded border transition-all cursor-pointer ${
                  stats.uplinkActive
                    ? 'bg-green-500/10 border-green-400 text-green-400'
                    : 'bg-red-500/10 border-red-400 text-red-400'
                }`}
              >
                {stats.uplinkActive ? 'ACTIVE' : 'OFFLINE'}
              </button>
            </div>

          </div>

        </div>

        {/* Right Column: Console Log Viewer terminal */}
        <div className="bg-[#171b28]/60 backdrop-blur-sm p-6 rounded border border-cyan-500/20 flex flex-col justify-between min-h-[380px]">
          
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span className="font-['Space_Grotesk'] text-sm font-bold uppercase tracking-widest text-slate-200">
                Core_Console
              </span>
            </div>
            <span className="font-data-mono text-[9px] text-slate-500">
              ENCRYPT: STABLE_SSL
            </span>
          </div>

          {/* Console Log streaming feed container */}
          <div className="flex-1 bg-slate-950 p-4 border border-cyan-950 rounded font-data-mono text-[10px] text-cyan-400 space-y-2 h-60 overflow-y-auto shadow-inner leading-relaxed">
            {logs.map((log, idx) => (
              <div key={idx} className="border-b border-cyan-950/20 pb-1">
                {log}
              </div>
            ))}
            <div className="w-1.5 h-3 bg-cyan-400 animate-pulse inline-block align-middle" />
          </div>

          <div className="flex gap-2 p-3 bg-cyan-950/20 border border-cyan-500/10 rounded mt-4 text-[10px] text-slate-500 font-data-mono leading-relaxed">
            <Info className="w-5 h-5 text-cyan-400 flex-shrink-0" />
            <span>
              // REGULATING CORE CPU LOAD VALUE SIGNIFICANTLY CONTROLS THE DYNAMIC ROTATION INDEX RATE SPEEDS.
            </span>
          </div>

        </div>

      </section>

    </div>
  );
};

export default System;
