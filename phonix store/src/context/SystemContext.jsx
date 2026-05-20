import React, { createContext, useState, useEffect } from 'react';

export const SystemContext = createContext();

export const SystemProvider = ({ children }) => {
  const [stats, setStats] = useState({
    latency: 24,
    signalStrength: 98,
    syncStatus: true,
    cpuLoad: 42,
    batteryTemp: 34.2,
    securityLevel: 9,
    hapticStrength: 3,
    overdriveMode: false,
    uplinkActive: true,
  });

  const [logs, setLogs] = useState([
    `[${new Date().toLocaleTimeString()}] CORE_KERNEL: Initializing Phonix OS v2.0.4`,
    `[${new Date().toLocaleTimeString()}] NETWORK: Handshake active via global satellite mesh`,
    `[${new Date().toLocaleTimeString()}] SECURITY: Encryption Level 9 active - ENCRYPTION_LEVEL_9_STABLE`,
    `[${new Date().toLocaleTimeString()}] HARDWARE: 16-Core Neural Engine initialized on standby`,
  ]);

  const addLog = (message) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [`[${time}] ${message}`, ...prev.slice(0, 49)]); // Keep last 50 logs
  };

  const toggleSync = () => {
    setStats((prev) => {
      const nextSync = !prev.syncStatus;
      addLog(nextSync ? "SYSTEM: Synchronizing neural link to devices." : "SYSTEM: Neural link disconnected.");
      return {
        ...prev,
        syncStatus: nextSync,
        latency: nextSync ? 24 : 999,
        signalStrength: nextSync ? 98 : 0,
      };
    });
  };

  const toggleOverdrive = () => {
    setStats((prev) => {
      const nextOverdrive = !prev.overdriveMode;
      addLog(nextOverdrive ? "SYSTEM_OVERDRIVE: Core frequency unlocked. Visual response set to 0ms latency." : "SYSTEM_OVERDRIVE: Normal operating mode restored.");
      return {
        ...prev,
        overdriveMode: nextOverdrive,
      };
    });
  };

  const setCpuLoad = (val) => {
    setStats((prev) => ({ ...prev, cpuLoad: val }));
  };

  const setSecurityLevel = (val) => {
    setStats((prev) => {
      addLog(`SECURITY: Core protection index set to level ${val}`);
      return { ...prev, securityLevel: val };
    });
  };

  const setHapticStrength = (val) => {
    setStats((prev) => {
      addLog(`HAPTICS: Pulse neural feedback gain updated to ${val}/5`);
      return { ...prev, hapticStrength: val };
    });
  };

  const toggleUplink = () => {
    setStats((prev) => {
      const nextUplink = !prev.uplinkActive;
      addLog(nextUplink ? "UPLINK: Direct satellite link re-established." : "UPLINK: Direct satellite link terminated by operator.");
      return { ...prev, uplinkActive: nextUplink };
    });
  };

  // Fluctuating values to simulate active telemetry
  useEffect(() => {
    const timer = setInterval(() => {
      setStats((prev) => {
        if (!prev.syncStatus) return prev;

        const baseLatency = prev.overdriveMode ? 8 : 22;
        const latencyNoise = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const nextLatency = Math.max(1, baseLatency + latencyNoise);

        const strengthNoise = Math.floor(Math.random() * 3) - 1; // -1 to +1
        const nextStrength = Math.min(100, Math.max(80, prev.signalStrength + strengthNoise));

        const tempNoise = (Math.random() * 0.4 - 0.2); // -0.2 to +0.2
        const targetTemp = prev.overdriveMode ? 42.5 : 34.2;
        const nextTemp = parseFloat((prev.batteryTemp + (targetTemp - prev.batteryTemp) * 0.1 + tempNoise).toFixed(1));

        const cpuNoise = Math.floor(Math.random() * 8) - 4; // -4 to +4
        const targetCpu = prev.overdriveMode ? 85 : 42;
        const nextCpu = Math.min(100, Math.max(5, Math.floor(prev.cpuLoad + (targetCpu - prev.cpuLoad) * 0.15 + cpuNoise)));

        return {
          ...prev,
          latency: nextLatency,
          signalStrength: nextStrength,
          batteryTemp: nextTemp,
          cpuLoad: nextCpu,
        };
      });
    }, 1500);

    return () => clearInterval(timer);
  }, []);

  return (
    <SystemContext.Provider
      value={{
        stats,
        logs,
        addLog,
        toggleSync,
        toggleOverdrive,
        setCpuLoad,
        setSecurityLevel,
        setHapticStrength,
        toggleUplink,
      }}
    >
      {children}
    </SystemContext.Provider>
  );
};
