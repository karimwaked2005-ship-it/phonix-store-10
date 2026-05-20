import React, { useContext, useEffect, useState } from 'react';
import { Activity, Radio, Shield, Zap, ToggleLeft, ToggleRight, Info } from 'lucide-react';
import { SystemContext } from '../context/SystemContext';

const Pulse = () => {
  const { stats, toggleSync, toggleOverdrive, setHapticStrength } = useContext(SystemContext);
  const [pingHistory, setPingHistory] = useState(Array(20).fill(25));

  // Record historical latencies for the dynamic graph representation
  useEffect(() => {
    if (!stats.syncStatus) {
      setPingHistory((prev) => [...prev.slice(1), 0]);
      return;
    }
    setPingHistory((prev) => [...prev.slice(1), stats.latency]);
  }, [stats.latency, stats.syncStatus]);

  // Convert ping array into SVG path points
  const getSvgPath = () => {
    const width = 500;
    const height = 150;
    const step = width / (pingHistory.length - 1);
    const points = pingHistory.map((val, idx) => {
      const x = idx * step;
      // Scale latency value (max 120ms represented visually inside height)
      const maxVal = 100;
      const normalizedVal = Math.min(maxVal, val);
      const y = height - (normalizedVal / maxVal) * (height - 20) - 10;
      return `${x},${y}`;
    });
    return `M ${points.join(' L ')}`;
  };

  const getStability = () => {
    if (!stats.syncStatus) return 'DISCONNECTED';
    if (stats.overdriveMode) return 'HYPER_STABLE (OVERDRIVE)';
    if (stats.latency > 50) return 'UNSTABLE_SIGNAL';
    return 'STABLE_WAVEFORM';
  };

  return (
    <div className="relative overflow-hidden z-10 py-24 select-none min-h-screen">
      
      {/* Title */}
      <section className="text-center mb-16 px-6 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 bg-cyan-950/20 border border-cyan-500/20 rounded px-2.5 py-1 text-cyan-400 font-data-mono text-[10px] tracking-wider mb-3 uppercase">
          <Activity className="w-3.5 h-3.5 animate-pulse" />
          <span>Neural Haptic Sync Center</span>
        </div>
        <h1 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-black text-white uppercase tracking-wider">
          Pulse_Controller
        </h1>
        <p className="text-slate-500 mt-2 text-xs sm:text-sm font-data-mono">
          MONITOR_NEURAL_LINK_LATENCY // CORE_SYNC_OVERLAY_TELEMETRY
        </p>
      </section>

      {/* Main Grid Panels */}
      <section className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8 z-10">
        
        {/* Left Column: Latency Waveform Graph */}
        <div className="lg:col-span-2 bg-[#171b28]/60 backdrop-blur-sm p-6 rounded border border-cyan-500/20 relative flex flex-col min-h-[380px]">
          
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <Radio className={`w-4 h-4 ${stats.syncStatus ? 'text-green-400 animate-pulse' : 'text-slate-600'}`} />
              <span className="font-['Space_Grotesk'] text-sm font-bold uppercase tracking-widest text-slate-200">
                Waveform_Telemetry
              </span>
            </div>
            <span className="font-data-mono text-[9px] text-slate-500">
              SAMPLE_FREQUENCY: 1.5Hz // STREAM: LATENCY_COORD
            </span>
          </div>

          {/* SVG Graph visualizer */}
          <div className="flex-1 bg-slate-950/80 rounded border border-cyan-950 p-4 relative overflow-hidden flex items-end">
            
            {/* Grid Overlay background lines */}
            <div className="absolute inset-0 grid grid-cols-5 grid-rows-3 opacity-10 pointer-events-none">
              {Array(15).fill(0).map((_, i) => (
                <div key={i} className="border-t border-r border-cyan-500/50" />
              ))}
            </div>

            {stats.syncStatus ? (
              <svg viewBox="0 0 500 150" className="w-full h-40 overflow-visible">
                <defs>
                  <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00f3ff" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#00f3ff" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                
                {/* Under Fill Path */}
                <path 
                  d={`${getSvgPath()} L 500,150 L 0,150 Z`} 
                  fill="url(#lineGrad)" 
                  className="transition-all duration-300"
                />

                {/* Main Stroke Path */}
                <path 
                  d={getSvgPath()} 
                  fill="none" 
                  stroke="#00f3ff" 
                  strokeWidth="2.5" 
                  className="transition-all duration-300 drop-shadow-[0_0_6px_#00f3ff]"
                />

                {/* Interactive ping node coordinates tracker */}
                {pingHistory.map((val, idx) => {
                  if (idx === pingHistory.length - 1) {
                    const step = 500 / (pingHistory.length - 1);
                    const x = idx * step;
                    const maxVal = 100;
                    const normalizedVal = Math.min(maxVal, val);
                    const y = 150 - (normalizedVal / maxVal) * (150 - 20) - 10;
                    return (
                      <g key={idx}>
                        <circle cx={x} cy={y} r="5" fill="#00f3ff" className="animate-ping" />
                        <circle cx={x} cy={y} r="3" fill="#ffffff" />
                      </g>
                    );
                  }
                  return null;
                })}
              </svg>
            ) : (
              /* Offline terminal screen */
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600 bg-black/90">
                <span className="font-data-mono text-xs uppercase animate-pulse">
                  [LINK_OFFLINE] // WAVEFORM_DATA_STREAM_HALTED
                </span>
              </div>
            )}
          </div>

          {/* Quick specs overlay stats */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-cyan-500/10 text-center font-data-mono">
            <div>
              <p className="text-[9px] text-slate-500 uppercase">Latency</p>
              <p className="text-sm font-bold text-cyan-400 mt-1">
                {stats.syncStatus ? `${stats.latency}ms` : '---'}
              </p>
            </div>
            <div>
              <p className="text-[9px] text-slate-500 uppercase">Sync_Accuracy</p>
              <p className="text-sm font-bold text-cyan-400 mt-1">
                {stats.syncStatus ? `${stats.signalStrength}%` : '0%'}
              </p>
            </div>
            <div>
              <p className="text-[9px] text-slate-500 uppercase">Frequency</p>
              <p className="text-sm font-bold text-cyan-400 mt-1">
                {stats.syncStatus ? (stats.overdriveMode ? '288Hz Unlocked' : '144Hz Stable') : '0Hz'}
              </p>
            </div>
          </div>

        </div>

        {/* Right Column: Signal & Control Settings panel */}
        <div className="space-y-6">
          
          {/* Dashboard Control Toggle options */}
          <div className="bg-[#171b28]/60 backdrop-blur-sm p-6 rounded border border-cyan-500/20 space-y-6">
            <h3 className="font-['Space_Grotesk'] text-sm font-bold uppercase tracking-widest text-slate-200 border-b border-cyan-500/10 pb-3 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>Link_Parameters</span>
            </h3>

            {/* Neural sync toggle switch */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-200 font-bold uppercase">Neural Sync Link</p>
                <p className="text-[10px] text-slate-500 font-data-mono">Device sync telemetry gateway</p>
              </div>
              <button 
                onClick={toggleSync}
                className="text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                {stats.syncStatus ? (
                  <ToggleRight className="w-10 h-10 text-cyan-400" />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-slate-600" />
                )}
              </button>
            </div>

            {/* Overdrive booster toggle */}
            <div className="flex items-center justify-between border-t border-cyan-500/10 pt-4">
              <div>
                <p className="text-xs text-slate-200 font-bold uppercase">Hyper Overdrive</p>
                <p className="text-[10px] text-slate-500 font-data-mono">Minimizes latency, increases heat</p>
              </div>
              <button 
                onClick={toggleOverdrive}
                disabled={!stats.syncStatus}
                className="disabled:opacity-30 disabled:cursor-not-allowed text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                {stats.overdriveMode ? (
                  <ToggleRight className="w-10 h-10 text-magenta-500 filter drop-shadow-[0_0_4px_#ff24e4]" />
                ) : (
                  <ToggleLeft className="w-10 h-10 text-slate-600" />
                )}
              </button>
            </div>

            {/* Haptic multiplier strength indices */}
            <div className="border-t border-cyan-500/10 pt-4 space-y-3">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs text-slate-200 font-bold uppercase">Haptic_Gain_Index</p>
                  <p className="text-[10px] text-slate-500 font-data-mono">Neural feedback intensity</p>
                </div>
                <span className="font-data-mono text-xs font-bold text-cyan-400">
                  {stats.hapticStrength}/5
                </span>
              </div>
              
              <div className="flex items-center gap-1.5 justify-between">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <button
                    key={lvl}
                    disabled={!stats.syncStatus}
                    onClick={() => setHapticStrength(lvl)}
                    className={`flex-1 py-1.5 border font-data-mono text-xs font-bold rounded transition-all cursor-pointer ${
                      !stats.syncStatus
                        ? 'border-slate-800 bg-slate-900/35 text-slate-700 cursor-not-allowed'
                        : stats.hapticStrength === lvl
                        ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400'
                        : 'border-slate-700/60 bg-transparent text-slate-500 hover:border-cyan-500/30 hover:text-cyan-300'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Quick Telemetry Summary Panel */}
          <div className="bg-[#171b28]/60 backdrop-blur-sm p-6 rounded border border-cyan-500/20 space-y-4">
            <h3 className="font-['Space_Grotesk'] text-sm font-bold uppercase tracking-widest text-slate-200 border-b border-cyan-500/10 pb-3 flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-cyan-400" />
              <span>Link_Security_Profile</span>
            </h3>
            
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 uppercase">Link Stability:</span>
                <span className={`font-data-mono font-bold ${
                  !stats.syncStatus ? 'text-red-400' : stats.overdriveMode ? 'text-magenta-400' : 'text-green-400'
                }`}>
                  {getStability()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 uppercase">Device Temp:</span>
                <span className={`font-data-mono font-bold ${
                  stats.batteryTemp > 40 ? 'text-yellow-400 animate-pulse' : 'text-slate-300'
                }`}>
                  {stats.syncStatus ? `${stats.batteryTemp}°C` : '---'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 uppercase">Encryption Code:</span>
                <span className="font-data-mono font-bold text-slate-300">
                  {stats.syncStatus ? 'SHA256_ACTIVE_L9' : 'INACTIVE'}
                </span>
              </div>
            </div>
            
            <div className="flex gap-2 p-3 bg-cyan-950/20 border border-cyan-500/10 rounded mt-4 text-[10px] text-slate-500 font-data-mono leading-relaxed">
              <Info className="w-5 h-5 text-cyan-400 flex-shrink-0" />
              <span>
                // OVERDRIVE UNLOCKS MAXIMUM CORES AND FORCES REFRESH UP TO 288Hz. OBSERVE THERMAL GAIN METRICS.
              </span>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Pulse;
