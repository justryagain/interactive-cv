import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECT_ITEMS } from '../data';
import { ProjectItem } from '../types';
import { Cpu, HardDrive, Sparkles, X, GitFork, ArrowUpRight, HelpCircle, Eye, LineChart } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  
  const currentProject = PROJECT_ITEMS.find((proj) => proj.id === selectedProjectId);

  return (
    <section
      id="projects-showcase"
      className="min-h-screen w-full flex flex-col justify-center py-20 px-6 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full space-y-10 z-10">
        
        {/* Section Header */}
        <div className="text-left space-y-1">
          <span className="font-mono text-xs text-blue-400 uppercase tracking-[0.2em] block">
            // SECTION_07: PRODUCTION SYSTEMS ARCHIVE
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Engineered Integrations
          </h2>
          <p className="text-gray-400 text-sm max-w-xl select-text">
            A portfolio of custom automation servers, cloud database triggers, compliance pipelines, and AI systems. 
            Click any schematic to open the detailed telemetry view.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {PROJECT_ITEMS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedProjectId(project.id)}
              className="bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-lg p-6 flex flex-col justify-between h-[280px] hover:border-cyan-550 shadow-[0_4px_30px_rgba(0,0,0,0.4)] cursor-pointer group hover:shadow-[0_0_35px_rgba(6,182,212,0.06)] transition-all duration-300 relative overflow-hidden"
            >
              {/* Corner tech indices */}
              <div className="absolute top-0 right-0 h-10 w-10 border-t border-r border-slate-800 pointer-events-none" />

              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[9px] text-cyan-400 bg-cyan-950/40 border border-cyan-500/15 px-2.5 py-1 rounded uppercase tracking-wider block">
                    {project.technologies[0]}
                  </span>
                  <span className="font-mono text-[9px] text-slate-500 select-none">
                    [ SYS_ENG::{project.id.toUpperCase()} ]
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight leading-tight group-hover:text-cyan-300 transition-colors select-text">
                    {project.title}
                  </h3>
                  <p className="text-xs text-cyan-400 font-mono">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed min-h-[36px] max-h-[36px] overflow-hidden text-ellipsis line-clamp-2 select-text font-light">
                  {project.description}
                </p>
              </div>

              {/* Card Footer tags and launch control */}
              <div className="border-t border-slate-805 pt-4 flex justify-between items-center text-xs">
                <div className="flex flex-wrap gap-1">
                  {project.technologies.slice(0, 3).map((tag) => (
                    <span key={tag} className="font-mono text-[8px] text-slate-400 bg-slate-950/80 border border-slate-800 px-1.5 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="font-mono text-[8px] text-slate-500 px-1 py-0.5">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-400 group-hover:underline font-bold">
                  <span>EXPAND SCHEMATICS</span>
                  <Eye className="h-3.5 w-3.5 animate-pulse" />
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Detailed Hologram System Overlay Panel */}
        <AnimatePresence>
          {selectedProjectId && currentProject && (
            <div className="fixed inset-0 bg-[#020617]/90 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
              {/* Backing screen block */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-4xl bg-slate-950 border border-slate-800 rounded-lg p-6 md:p-8 shadow-[0_0_60px_rgba(6,182,212,0.1)] relative max-h-[90vh] overflow-y-auto"
              >
                {/* Visual grid backing overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.01)_1px,transparent_1px)] bg-[size:100%_12px] opacity-40 pointer-events-none" />

                {/* Close terminal button */}
                <button
                  onClick={() => setSelectedProjectId(null)}
                  className="absolute top-5 right-5 h-9 w-9 rounded-full bg-slate-900 border border-slate-800 hover:border-cyan-400 text-slate-400 hover:text-white flex items-center justify-center transition-all cursor-pointer z-30"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Grid container contents */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 pt-4 select-text">
                  
                  {/* Left segment specs: narrative */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="space-y-1.5">
                      <span className="font-mono text-[10px] text-cyan-400 bg-cyan-950/50 border border-cyan-500/20 px-3 py-1 rounded-full uppercase tracking-widest inline-block select-none">
                        Telemetry Core Operational Report
                      </span>
                      <h3 className="text-2xl md:text-4xl font-bold text-white tracking-tight">
                        {currentProject.title}
                      </h3>
                      <p className="font-mono text-xs text-blue-300">
                        {currentProject.subtitle}
                      </p>
                    </div>

                    {/* Challenge Block */}
                    <div className="p-4 rounded-xl bg-red-950/10 border border-red-500/20 space-y-1.5">
                      <h4 className="font-mono text-xs text-red-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <HelpCircle className="h-4 w-4" />
                        <span>The Operational Obstacle (Challenge):</span>
                      </h4>
                      <p className="text-xs text-gray-300 leading-relaxed">
                        {currentProject.challenge}
                      </p>
                    </div>

                    {/* Solution Block */}
                    <div className="p-4 rounded-xl bg-emerald-950/10 border border-emerald-500/20 space-y-1.5">
                      <h4 className="font-mono text-xs text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <GitFork className="h-4 w-4" />
                        <span>Engineered Integration (Solution):</span>
                      </h4>
                      <p className="text-xs text-gray-300 leading-relaxed">
                        {currentProject.solution}
                      </p>
                    </div>

                    {/* Impact Block */}
                    <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 space-y-1.5">
                      <h4 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <LineChart className="h-4 w-4" />
                        <span>Direct Business Value Yielded:</span>
                      </h4>
                      <p className="text-xs text-white font-medium leading-relaxed">
                        {currentProject.impact}
                      </p>
                    </div>
                  </div>

                  {/* Right segment specs: dynamic architecture map visual */}
                  <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
                    <div className="space-y-4">
                      <h4 className="font-mono text-xs text-gray-400 uppercase tracking-widest block border-b border-gray-950 pb-2">
                        System Architecture Diagnostics:
                      </h4>

                      {/* Diagnostic list stepper */}
                      <div className="space-y-3 relative pl-4 border-l border-blue-500/15">
                        {currentProject.architectureSteps.map((step, sIdx) => (
                          <div key={sIdx} className="relative space-y-0.5">
                            {/* Bullet timeline counts */}
                            <span className="absolute -left-[23px] top-0.5 h-4.5 w-4.5 rounded-full bg-cyan-950 text-cyan-400 font-mono text-[9px] font-bold border border-cyan-500/30 flex items-center justify-center select-none">
                              {sIdx + 1}
                            </span>
                            <p className="text-xs text-gray-300 pl-2 leading-relaxed">
                              {step}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies suite capsules */}
                    <div className="space-y-3 pt-6 border-t border-gray-950">
                      <span className="font-mono text-[10px] text-gray-500 uppercase tracking-wider block">
                        Full Integrated Technologies:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {currentProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[9px] text-cyan-300 bg-cyan-950/35 border border-cyan-500/15 px-2 py-1 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
