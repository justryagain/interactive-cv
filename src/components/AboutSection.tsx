import React from 'react';
import { motion } from 'motion/react';
import { Shield, Brain, Sparkles, Terminal, Activity, Code2, Cpu } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about-me"
      className="min-h-screen w-full flex flex-col justify-center py-20 px-6 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center z-10">
        
        {/* Left Column: Visual Hologram Frame / System Status Dashboard */}
        <div className="lg:col-span-5 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-lg p-5 font-mono shadow-[0_0_50px_rgba(0,240,255,0.02)] relative"
          >
            {/* Corner Bracket Accents representing custom sci-fi hardware boundaries */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-500/60" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-500/60" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan-500/60" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-500/60" />

            <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs border-b border-slate-800/80 pb-3 mb-4">
              <Activity className="h-4 w-4 animate-pulse" />
              <span>DIAGNOSTIC_DAEMON: ACTIVE</span>
            </div>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex justify-between items-center bg-slate-950/45 p-2 rounded border border-slate-800/40">
                <span className="text-slate-500 font-mono">CORE_ENGINEER:</span>
                <span className="text-white font-bold tracking-wider">ANDREI COSCIUC</span>
              </div>
              <div className="flex justify-between items-center bg-slate-950/45 p-2 rounded border border-slate-800/40">
                <span className="text-slate-500 font-mono">AUTOMATION_STRENGTH:</span>
                <span className="text-cyan-400 font-bold">EXCELLENT (95%)</span>
              </div>
              <div className="flex justify-between items-center bg-slate-950/45 p-2 rounded border border-slate-800/40">
                <span className="text-slate-500 font-mono">INFRA_STRATEGY:</span>
                <span className="text-cyan-500 font-bold">SERVERLESS_COMPLIANT</span>
              </div>
              <div className="flex justify-between items-center bg-slate-950/45 p-2 rounded border border-slate-800/40">
                <span className="text-slate-500 font-mono">AI_INTEGRATION:</span>
                <span className="text-cyan-400 font-bold">READY (GEMINI-SDK)</span>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-800/60 pt-4 text-[9px] text-slate-500 space-y-1">
              <div>// AGENT CAPABILITIES SECURED:</div>
              <div>&gt; AZURE CLOUD (APP_SERVICES, COSMOS_DB, KEY_VAULT)</div>
              <div>&gt; CODE_COMPILER (C#, .NET, POWERSHELL, TYPESCRIPT)</div>
              <div>&gt; ENGINE_OPTIMIZED (CI/CD DEPLOY, DOCKER)</div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Narrative Biography emergence */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <span className="font-mono text-xs text-cyan-400 uppercase tracking-[0.2em] block">
              // SECTION_02: PROFILE SUMMARY
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-tight relative">
              Pioneering the Cloud Automation Frontier
            </h2>
          </div>

          <div className="space-y-4 text-slate-100 text-sm md:text-base leading-relaxed select-text font-normal p-6 md:p-8 bg-slate-950/80 backdrop-blur-md border border-slate-900 rounded-lg shadow-2xl relative">
            <p>
              I am a specialized <strong className="text-cyan-400 font-bold">Cloud Automation Engineer and Software Engineer</strong> dedicated to carving out efficient, highly-scalable, and secure digital architectures. I approach operational hurdles with a disciplined software engineering mind, seeking to automate manual work entirely so systems can auto-heal, auto-scale, and perform with perfect predictability.
            </p>
            <p>
              My journey centers on the <strong className="text-cyan-300 font-bold">Azure ecosystem</strong>, implementing complex configurations with C#/.NET structures and robust PowerShell cmdlets. My modern DevOps pipeline designs focus on reducing release latency and guaranteeing high-availability cloud services.
            </p>
            <p>
              Furthermore, I harness advanced AI technologies by integrating the <strong className="text-cyan-400 font-bold">Gemini API</strong>, developing next-generation automation agents that transform traditional workflows from standard scripts to adaptive responsive experiences.
            </p>
          </div>

          {/* Key pillars dashboard panel grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 font-sans">
            <motion.div
              whileHover={{ y: -4, borderColor: 'rgba(6, 182, 212, 0.4)' }}
              className="p-4 rounded-lg bg-slate-900/35 border border-slate-800 flex items-start gap-3 transition-colors duration-300"
            >
              <div className="p-2 rounded bg-cyan-500/10 text-cyan-400">
                <Code2 className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-mono text-xs text-white uppercase tracking-wider mb-1 font-bold">Software Craft</h4>
                <p className="text-xs text-slate-400 leading-normal">Building clean object-oriented APIs and background service runtimes with .NET Core.</p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4, borderColor: 'rgba(6, 182, 212, 0.4)' }}
              className="p-4 rounded-lg bg-slate-900/35 border border-slate-800 flex items-start gap-3 transition-colors duration-300"
            >
              <div className="p-2 rounded bg-cyan-500/10 text-cyan-400">
                <Cpu className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-mono text-xs text-white uppercase tracking-wider mb-1 font-bold">DevOps Pipeline Plan</h4>
                <p className="text-xs text-slate-400 leading-normal">Orchestrating container setups, Terraform configurations, and robust multi-stage pipelines.</p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4, borderColor: 'rgba(6, 182, 212, 0.4)' }}
              className="p-4 rounded-lg bg-slate-900/35 border border-slate-800 flex items-start gap-3 transition-colors duration-300"
            >
              <div className="p-2 rounded bg-cyan-500/10 text-cyan-400">
                <Brain className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-mono text-xs text-white uppercase tracking-wider mb-1 font-bold">AI Cloud Synergy</h4>
                <p className="text-xs text-slate-400 leading-normal">Triggering cognitive endpoints to automate monitoring evaluations and alert systems.</p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4, borderColor: 'rgba(6, 182, 212, 0.4)' }}
              className="p-4 rounded-lg bg-slate-900/35 border border-slate-800 flex items-start gap-3 transition-colors duration-300"
            >
              <div className="p-2 rounded bg-cyan-500/10 text-cyan-400">
                <Shield className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-mono text-xs text-white uppercase tracking-wider mb-1 font-bold">Security Enforcement</h4>
                <p className="text-xs text-slate-400 leading-normal">Implementing secret vaults, token operations, and secure key configurations directly.</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
