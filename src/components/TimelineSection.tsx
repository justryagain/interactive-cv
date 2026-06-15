import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TIMELINE_DATA } from '../data';
import { Briefcase, Calendar, CheckCircle, Flame, ArrowLeft, ArrowRight } from 'lucide-react';

export const TimelineSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const handlePrev = () => {
    setActiveIdx((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => Math.min(TIMELINE_DATA.length, prev + 1));
  };

  return (
    <section
      id="timeline-checkpoint"
      className="relative min-h-screen w-full flex flex-col justify-center py-16 px-6 md:px-12 overflow-hidden select-none bg-[#020617]/40 backdrop-blur-[2px]"
    >
      {/* Visual background starfield/grid accents */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.01)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-950/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="text-left">
            <span className="font-mono text-xs text-cyan-400 uppercase tracking-[0.25em] block">
              // SECTION_03: HISTORIC TIMELINE
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-tight mt-1">
              Professional Cloud Path
            </h2>
            <p className="text-slate-400 text-sm md:text-base mt-2 max-w-xl font-light">
              Interactive workspace showcase tracking former milestones, container automation matrices, and high-availability enterprise launches.
            </p>
          </div>

          {/* Premium Control Center Controls */}
          <div className="flex items-center gap-4 shrink-0 bg-slate-950/80 border border-slate-900 px-4 py-2.5 rounded-lg shadow-xl backdrop-blur-md">
            <span className="font-mono text-[11px] text-slate-400 tracking-wider">
              INDEX: <strong className="text-cyan-400 font-bold">0{activeIdx + 1}</strong> / 0{TIMELINE_DATA.length + 1}
            </span>
            <div className="h-4 w-[1px] bg-slate-800" />
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                disabled={activeIdx === 0}
                className={`w-9 h-9 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                  activeIdx === 0
                    ? 'border-slate-900 bg-slate-950/20 text-slate-700 pointer-events-none'
                    : 'border-slate-800 bg-slate-900 hover:border-cyan-400 text-slate-200 hover:text-cyan-400 shadow-md active:scale-95'
                }`}
                title="Previous Milestone"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                onClick={handleNext}
                disabled={activeIdx === TIMELINE_DATA.length}
                className={`w-9 h-9 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                  activeIdx === TIMELINE_DATA.length
                    ? 'border-slate-900 bg-slate-950/20 text-slate-700 pointer-events-none'
                    : 'border-slate-800 bg-slate-900 hover:border-cyan-400 text-slate-200 hover:text-cyan-400 shadow-md active:scale-95'
                }`}
                title="Next Milestone"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Moving Carousel Container Slider Viewport */}
        <div className="relative w-full overflow-hidden py-4 rounded-xl">
          <motion.div
            animate={{ x: `calc(-${activeIdx} * (100% + 24px))` }}
            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
            className="flex gap-6 w-full"
          >
            {TIMELINE_DATA.map((item, index) => (
              <div
                key={item.id}
                className="w-full shrink-0 flex-none"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-stretch">
                  
                  {/* Left Block card - Summary & Metadata (Span 5) */}
                  <div className="lg:col-span-5 bg-slate-900/70 border border-slate-800 p-6 md:p-8 rounded-lg relative flex flex-col justify-between shadow-2xl backdrop-blur-md">
                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-500/40 rounded-tl-sm pointer-events-none" />
                    <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-500/40 rounded-tr-sm pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan-500/40 rounded-bl-sm pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-500/40 rounded-br-sm pointer-events-none" />

                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-[9px] text-cyan-400 font-bold bg-cyan-950/50 border border-cyan-500/20 px-3 py-1 rounded uppercase select-none tracking-wider">
                          {item.category}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs font-mono text-slate-300 bg-slate-950/80 border border-slate-800 px-3 py-1 rounded">
                          <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                          <span>{item.period}</span>
                        </div>
                      </div>

                      <div className="space-y-1 pt-2">
                        <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-none pt-1">
                          {item.role}
                        </h3>
                        <p className="text-sm md:text-base text-cyan-400 flex items-center gap-1.5 font-sans font-medium mt-1">
                          <Briefcase className="h-4 w-4 text-cyan-400 shrink-0" />
                          <span>{item.company}</span>
                        </p>
                      </div>

                      <p className="text-xs md:text-sm text-slate-400 leading-normal font-sans font-light border-l border-slate-800 pl-4 py-1">
                        System engineering infrastructure deployed natively. Guarantees 99.9% redundant uptime capabilities and microservices isolation.
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-800/80">
                      <div className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block mb-3 font-semibold">
                        // SECURE_VERIFIER_KEY
                      </div>
                      <span className="font-mono text-xs text-slate-400 bg-slate-950 px-3 py-1.5 rounded border border-slate-900 block select-all">
                        AUTH_HASH::{Math.random().toString(16).substring(2, 10).toUpperCase()}::{item.id}
                      </span>
                    </div>
                  </div>

                  {/* Right Block card - Action Achievements & Analytics (Span 7) */}
                  <div className="lg:col-span-7 bg-slate-950/70 border border-slate-900 p-6 md:p-8 rounded-lg flex flex-col justify-between shadow-2xl backdrop-blur-md">
                    <div className="space-y-6">
                      <h4 className="font-mono text-xs text-white uppercase tracking-widest font-bold border-b border-slate-900 pb-3 block select-none">
                        // INTEGRATION_TELEMETRY_OUTCOMES:
                      </h4>

                      {/* Bullet Highlights - with maximized white text contrast */}
                      <div className="space-y-3.5">
                        {item.achievements.map((bullet, bIdx) => (
                          <div key={bIdx} className="flex gap-3 items-start text-xs sm:text-sm text-white leading-relaxed select-text font-normal">
                            <CheckCircle className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>

                      {/* Core Technical Tag Capsules */}
                      <div className="pt-2">
                        <span className="font-mono text-[9px] text-slate-500 block mb-2 font-semibold">// ACCREDITED_TECH:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {item.technologies.map((tech) => (
                            <span key={tech} className="font-mono text-[9px] text-cyan-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded font-medium shadow-[0_1px_4px_rgba(0,0,0,0.2)]">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Operational Metrics Panels */}
                    <div className="mt-8 pt-6 border-t border-slate-900/80 grid grid-cols-3 gap-3">
                      {item.metrics.map((metric, mIdx) => (
                        <div key={mIdx} className="bg-slate-950/90 border border-slate-800 rounded-md p-3 text-center shadow-inner">
                          <span className="font-mono text-[9px] text-slate-500 uppercase tracking-wider block font-bold leading-normal truncate">
                            {metric.label}
                          </span>
                          <span className="text-sm sm:text-base font-black text-cyan-400 font-mono tracking-tight mt-1 block">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>

                  </div>

                </div>
              </div>
            ))}

            {/* Final Continuous Scaling Loop placeholder item */}
            <div className="w-full shrink-0 flex-none col-span-12">
              <div className="bg-slate-900/60 border border-slate-800 p-8 md:p-12 rounded-lg flex flex-col items-center justify-center text-center space-y-6 min-h-[400px] shadow-2xl backdrop-blur-md">
                <div className="w-14 h-14 rounded-full bg-cyan-950/40 flex items-center justify-center border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.15)] animate-pulse">
                  <Flame className="h-7 w-7 text-cyan-400" />
                </div>
                <div className="max-w-md space-y-2">
                  <h4 className="font-black text-white text-xl md:text-2xl tracking-tight">Continuous Cloud Pipeline Scaling</h4>
                  <p className="text-slate-300 text-sm font-light leading-relaxed pl-4 pr-4">
                    My cloud architecture matrix remains active, absorbing modern multi-cloud blueprints, advanced automation daemon designs, and strict zero-trust parameters to pioneer operational integrity.
                  </p>
                </div>
                <button
                  onClick={() => setActiveIdx(0)}
                  className="px-6 py-2.5 border border-cyan-500/35 hover:border-cyan-400 text-cyan-400 hover:text-white bg-cyan-950/20 rounded font-mono text-xs tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(6,182,212,0.1)] active:scale-95 cursor-pointer"
                >
                  Restart History Track
                </button>
              </div>
            </div>

          </motion.div>
        </div>

        {/* Carousel indicator dots track */}
        <div className="flex items-center justify-center gap-2 mt-8 z-10">
          {Array.from({ length: TIMELINE_DATA.length + 1 }).map((_, dIdx) => (
            <button
              key={dIdx}
              onClick={() => setActiveIdx(dIdx)}
              className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                dIdx === activeIdx
                  ? 'bg-cyan-400 w-8 shadow-[0_0_8px_rgba(6,182,212,0.5)]'
                  : 'bg-slate-800 hover:bg-slate-600 w-2'
              }`}
              title={`Jump to index ${dIdx}`}
              style={{ WebkitTapHighlightColor: 'transparent' }}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
