import React, { useContext } from 'react';
import { Cpu, Terminal, Shield, Zap, Sparkles, Award } from 'lucide-react';
import { SystemContext } from '../context/SystemContext';

const About = () => {
  const { stats } = useContext(SystemContext);

  const teamGrid = [
    {
      name: 'Karim Waked',
      role: 'System Core Lead / Principal Architect',
      code: 'KW_CORE_LEAD_V1',
      desc: 'Formulates and maintains overall neural sync operating system structures and satellite uplink protocols.',
    },
    {
      name: 'Dr. Evelyn Moss',
      role: 'Quantum Haptic Specialist',
      code: 'EM_HAPTICS_DEV',
      desc: 'Engineered the 0ms photon-display rendering matrices and neural haptic feedback algorithms.',
    },
    {
      name: 'Jax Carson',
      role: 'Core Hardware Cryptographer',
      code: 'JC_SHIELD_SEC',
      desc: 'Maintains firewall integrity, direct satellite uplinks, and security protocols level 9.',
    }
  ];

  const achievementMetrics = [
    { label: 'Secure Nodes Connected', value: '45,290' },
    { label: 'Waveforms Stabilized', value: '1.2B+' },
    { label: 'Satellite Uplink Channels', value: '180+' },
    { label: 'Neural Core Latency', value: '< 10ms' }
  ];

  return (
    <div className="relative overflow-hidden z-10 py-24 select-none min-h-screen">
      
      {/* Title */}
      <section className="text-center mb-16 px-6 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 bg-cyan-950/20 border border-cyan-500/20 rounded px-2.5 py-1 text-cyan-400 font-data-mono text-[10px] tracking-wider mb-3 uppercase">
          <Award className="w-3.5 h-3.5" />
          <span>Engineering Mission Specifications</span>
        </div>
        <h1 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-black text-white uppercase tracking-wider">
          Mission_About
        </h1>
        <p className="text-slate-500 mt-2 text-xs sm:text-sm font-data-mono">
          PHONIX_ENGINEERING_HISTORY // CORE_OPERATIONS_DIRECTORY
        </p>
      </section>

      {/* Main content grid */}
      <section className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 z-10 items-center">
        
        {/* Left Side specs details */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 border border-cyan-500/30 px-3 py-1 bg-cyan-950/20 rounded">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            <span className="font-data-mono text-cyan-400 text-xs tracking-widest uppercase">
              DEVICES_BUILT_FOR_GRID
            </span>
          </div>

          <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-black text-white uppercase tracking-tight leading-snug">
            Engineering <span className="text-cyan-400">Mobile Workstations</span> For Quantum Multi-Tasking
          </h2>

          <p className="text-slate-400 text-sm leading-relaxed">
            At PHONIX, we don't just build smartphones; we build devices that serve as secure, encrypted workstations for neural multi-tasking. Founded under strict cryptographic parameters, our hardware is designed for zero data leakages, zero visual display latency, and extreme high-fidelity calculations.
          </p>

          <p className="text-slate-400 text-sm leading-relaxed">
            Every layer, from the Graphene-Ion power core to the triple-lens optical matrix, is engineered to exceed military-grade benchmarks. Maintain absolute sovereignty over your local network variables.
          </p>
        </div>

        {/* Right Side: Achievements telemetry grid */}
        <div className="grid grid-cols-2 gap-4">
          {achievementMetrics.map((metric, idx) => (
            <div 
              key={idx}
              className="bg-[#171b28]/60 backdrop-blur-sm p-6 rounded border border-cyan-500/20 flex flex-col justify-between hover:border-cyan-400/40 transition-all duration-300"
            >
              <span className="font-data-mono text-2xl sm:text-3xl font-black text-cyan-400 drop-shadow-[0_0_6px_rgba(0,243,255,0.2)]">
                {metric.value}
              </span>
              <span className="font-data-mono text-[9px] text-slate-500 uppercase tracking-wider mt-3">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

      </section>

      {/* Cyberpunk Team Directory section */}
      <section className="bg-black/50 border-y border-cyan-500/10 py-20 relative overflow-hidden">
        <div className="absolute inset-0 scanline-overlay opacity-5 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 z-10">
          
          <div className="text-center mb-16">
            <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              Operator_Directory
            </h2>
            <p className="font-data-mono text-cyan-400 text-xs mt-1">
              SYSTEM_AUTHORIZATION_CREDENTIALS // SECURE_CLEARANCE
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamGrid.map((team, idx) => (
              <div 
                key={idx}
                className="bg-[#171b28]/80 p-6 rounded border-l-4 border-cyan-400 shadow-xl space-y-4 hover:translate-y-[-2px] transition-transform duration-200"
              >
                <div>
                  <h4 className="font-['Space_Grotesk'] text-base font-bold text-slate-200 uppercase tracking-tight">
                    {team.name}
                  </h4>
                  <p className="text-[10px] text-cyan-400 font-data-mono mt-0.5">
                    ROLE: {team.role}
                  </p>
                </div>
                
                <p className="text-slate-400 text-xs leading-relaxed">
                  {team.desc}
                </p>

                <div className="pt-3 border-t border-cyan-500/10 font-data-mono text-[8px] text-slate-500 flex justify-between uppercase">
                  <span>CLEARENCE: DEEP_MESH</span>
                  <span className="text-slate-400 font-bold">{team.code}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};

export default About;
