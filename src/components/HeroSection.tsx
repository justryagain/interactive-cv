import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, Cpu, Cloud, Zap, ArrowDown } from 'lucide-react';

interface HeroSectionProps {
  onScrollToNext: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onScrollToNext }) => {
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [bootProgress, setBootProgress] = useState(0);
  const [bootComplete, setBootComplete] = useState(false);

  // Simulated rapid professional shell boot logs to establish true high-tech aesthetic
  useEffect(() => {
    const logs = [
      'SYSTEM_INIT_SEQ: STARTING SECURE CLOUD GATEWAY...',
      'CONNECTING_TO_AZURE_SUITE... STATE: COMPLIANT',
      'RECRUITING_SERVERLESS_RUNTIME: INJECTING C#/.NET WRAPPERS',
      'SPAWNING_POWERSHELL_DAEMON [PID: 4809]... PASS',
      'ESTABLISHING_NEURAL_NETWORK_BRIDGES... ALL ACTIVE',
      'GALAXY_GRAPH_MAPPING: COMPILING PORTFOLIO MODULES...',
      'SUCCESS: CONVERGENCE ACHIEVED. PROTOCOL LIVE.',
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        setTerminalLogs((prev) => [...prev, logs[currentLogIndex]]);
        currentLogIndex++;
        setBootProgress((prev) => Math.min(100, Math.floor((currentLogIndex / logs.length) * 100)));
      } else {
        clearInterval(interval);
        setTimeout(() => setBootComplete(true), 400);
      }
    }, 450);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero-section"
      className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-12 select-none overflow-hidden"
    >
      {/* High contrast center lighting backplate to prevent neural network wash-out */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-950/20 rounded-full blur-[140px] pointer-events-none z-0 select-none" />

      {/* Cyber Console Boot Loader */}
      {!bootComplete && (
        <div className="fixed inset-0 bg-[#02040c] z-50 flex flex-col items-center justify-center p-6 border-t-2 border-cyan-500/30">
          <div className="w-full max-w-xl bg-black/80 border border-cyan-500/20 rounded-lg p-5 font-mono shadow-[0_0_40px_rgba(0,240,255,0.06)] relative overflow-hidden">
            {/* Holographic scanning line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-400/40 animate-pulse pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-cyan-500/10 pb-3 mb-4 text-xs text-cyan-400">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 animate-pulse" />
                <span>ANDREI_COSCIUC_CORE_INITIALIZER.sh</span>
              </div>
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/30" />
              </div>
            </div>

            <div className="space-y-2 text-[11px] text-left text-blue-300 min-h-[160px] max-h-[160px] overflow-y-auto">
              {terminalLogs.map((log, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex gap-2 items-start"
                >
                  <span className="text-cyan-400 font-bold select-none">&gt;</span>
                  <span className="font-mono tracking-tight">{log}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-5 pt-3 border-t border-cyan-500/10 flex items-center justify-between">
              <div className="w-full bg-cyan-950/40 h-1.5 rounded-full overflow-hidden border border-cyan-500/15">
                <div
                  className="bg-cyan-400 h-full rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(0,240,255,0.6)]"
                  style={{ width: `${bootProgress}%` }}
                />
              </div>
              <span className="ml-4 font-mono text-[11px] text-cyan-400 w-12 text-right">
                {bootProgress}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Hero Elements */}
      <div className="w-full max-w-5xl text-center space-y-6 z-10">
        
        {/* Futuristic Status Micro-Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-950/50 to-blue-950/50 border border-cyan-500/30 hover:border-cyan-400/60 rounded-full px-4 py-1.5 font-mono text-xs text-cyan-400 tracking-wider shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span>ANDREI COSCIUC // CORE SYSTEM ACTIVE</span>
        </motion.div>

        {/* Massive Screen-Filling Title */}
        <div className="space-y-4 select-text relative">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1.2 }}
            className="text-cyan-400 font-mono text-[10px] sm:text-xs tracking-[0.4em] uppercase font-bold"
          >
            NATIVE CLOUD INTEGRATOR // DEVOPS ENGINEER
          </motion.div>

          <h1 className="relative font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tighter leading-[0.85] text-center flex flex-col items-center select-none">
            {/* Structured main typography with full pure white and strong high-contrast drop-shadow */}
            <span className="text-white transform transition-transform duration-500 font-extrabold tracking-tighter uppercase block drop-shadow-[0_4px_30px_rgba(255,255,255,0.25)] py-1">
              ANDREI<br />COSCIUC
            </span>
          </h1>
        </div>

        {/* Dynamic Multi-Field Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto pt-4 relative z-10"
        >
          <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-800 px-4 py-2 rounded-md text-xs font-mono text-slate-200">
            <Cpu className="h-4 w-4 text-cyan-500" />
            <span>Software Engineer</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-700/80 px-4 py-2 rounded-md text-xs font-mono text-cyan-400 font-semibold shadow-[0_0_15px_rgba(6,182,212,0.1)]">
            <Cloud className="h-4 w-4 text-cyan-400 animate-pulse" />
            <span>Cloud Automation Engineer</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-800 px-4 py-2 rounded-md text-xs font-mono text-slate-200">
            <Zap className="h-4 w-4 text-cyan-500" />
            <span>DevOps & AI Solutions</span>
          </div>
        </motion.div>

        {/* Punchy Narrative Intro WITHOUT background or borders for an ultra-clean, high-end look */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="max-w-2xl mx-auto text-base md:text-lg text-white font-sans font-medium leading-relaxed tracking-wide select-text border-l-4 border-cyan-400 pl-6 py-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
        >
          Architecting resilient, serverless cloud solutions and automated pipelines. 
          Bridging standard enterprise workflows with C#/.NET structures and Gemini AI modules 
          for ultra-reliable tech scaling.
        </motion.p>

        {/* Initialize Catalyst Buttons from Design HTML */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-6"
        >
          <button 
            onClick={onScrollToNext}
            className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold uppercase text-xs tracking-widest transition-all rounded-sm cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]"
          >
            Initialize Journey
          </button>
          <button 
            onClick={() => {
              const el = document.getElementById('projects-showcase');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3 border border-slate-800 hover:border-slate-500 text-slate-200 font-bold uppercase text-xs tracking-widest transition-all hover:bg-white/5 rounded-sm cursor-pointer"
          >
            View Repository
          </button>
        </motion.div>
      </div>

      {/* Pulsing down action catalyst */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group"
        onClick={onScrollToNext}
      >
        <span className="font-mono text-[10px] text-cyan-500/60 group-hover:text-cyan-400 tracking-[0.2em] uppercase transition-all">
          SCROLL TO EXPLORE
        </span>
        <div className="relative flex items-center justify-center w-8 h-8 rounded-full border border-cyan-500/20 group-hover:border-cyan-400/60 bg-black/25 transition-all">
          <div className="absolute inset-0 rounded-full bg-cyan-500/5 animate-ping" />
          <ArrowDown className="h-4 w-4 text-cyan-400 group-hover:translate-y-0.5 transition-transform" />
        </div>
      </motion.div>
    </section>
  );
};
