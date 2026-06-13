import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILL_ITEMS } from '../data';
import { SkillItem } from '../types';
import { Cpu, Terminal, Layers, Database, Brain, GitFork, Award, ExternalLink, Sliders } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'cloud' | 'automation' | 'development' | 'data' | 'ai'>('all');

  // Filter skills list depending on tab selection
  const filteredSkills = SKILL_ITEMS.filter((skill) => {
    if (activeTab === 'all') return true;
    return skill.category === activeTab;
  });

  // Map category icons to Lucide icons
  const renderCategoryIcon = (category: string) => {
    const style = "h-4 w-4 shrink-0";
    switch (category) {
      case 'cloud': return <Layers className={`${style} text-blue-400`} />;
      case 'automation': return <Terminal className={`${style} text-cyan-400`} />;
      case 'development': return <Cpu className={`${style} text-purple-400`} />;
      case 'data': return <Database className={`${style} text-teal-400`} />;
      case 'ai': return <Brain className={`${style} text-rose-400`} />;
      default: return <Sliders className={style} />;
    }
  };

  return (
    <section
      id="skills-matrix"
      className="min-h-screen w-full flex flex-col justify-center py-20 px-6 md:px-12 relative overflow-hidden bg-black/40"
    >
      <div className="max-w-6xl mx-auto w-full space-y-8 z-10">
        
        {/* Header Block Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="text-left space-y-1">
            <span className="font-mono text-xs text-blue-400 uppercase tracking-[0.2em] block">
              // SECTION_05: CORE SKILLS MATRIX
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
              Tactical Technical Suite
            </h2>
            <p className="text-gray-400 text-sm max-w-xl select-text">
              Holographic control decks representing core development paradigms, infrastructure systems, 
              and enterprise cloud automation wrappers.
            </p>
          </div>

          {/* Filtering Tabs Controls representing terminal dials */}
          <div className="flex flex-wrap gap-1.5 bg-black/60 p-1.5 rounded-lg border border-blue-500/15 max-w-max">
            {(['all', 'cloud', 'development', 'automation', 'data', 'ai'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded font-mono text-[10px] sm:text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                  activeTab === tab
                    ? 'bg-cyan-500 text-black font-semibold shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Matrix Grid displaying skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -15 }}
                transition={{ delay: index * 0.04, duration: 0.35 }}
                whileHover={{ y: -4, borderColor: 'rgba(0, 240, 255, 0.45)' }}
                className="bg-black/85 border border-blue-500/15 rounded-xl p-5 flex flex-col justify-between relative overflow-hidden group hover:shadow-[0_0_20px_rgba(0,240,255,0.02)] transition-all duration-300"
              >
                {/* Visual scanner background line */}
                <span className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent w-full opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="space-y-4">
                  {/* Skill header */}
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-gray-900/50 border border-gray-800 rounded-lg">
                        {renderCategoryIcon(skill.category)}
                      </div>
                      <h4 className="font-bold text-white text-sm select-text">
                        {skill.name}
                      </h4>
                    </div>
                    
                    {/* Level percentage index */}
                    <span className="font-mono text-[10px] text-cyan-400 bg-cyan-950/40 border border-cyan-500/15 px-1.5 py-0.5 rounded">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="text-xs text-gray-400 leading-normal select-text">
                    {skill.description}
                  </p>

                  {/* Animated Skill Loading Bar */}
                  <div className="space-y-1">
                    <div className="w-full bg-gray-900/60 h-[3px] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.1 }}
                        className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full"
                      />
                    </div>
                  </div>

                  {/* Detailed features bullet lists */}
                  <div className="space-y-1.5 pt-2 border-t border-gray-900 leading-relaxed">
                    {skill.details.map((bullet, bulletIdx) => (
                      <div key={bulletIdx} className="font-mono text-[9px] text-blue-300/80 flex items-center gap-1.5">
                        <span className="text-cyan-400">&gt;</span>
                        <span className="select-text">{bullet}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Cyber indices */}
                <div className="mt-4 flex justify-between items-center text-[8px] font-mono text-gray-600 border-t border-gray-900/20 pt-3">
                  <span>DEPLOYMENT::READY</span>
                  <span>CAT::{skill.category.toUpperCase()}</span>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Tactical suite console help alert */}
        <div className="bg-cyan-950/20 border border-cyan-500/10 p-3 rounded-lg flex items-center justify-between text-xs font-mono text-cyan-400">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 animate-bounce" />
            <span>COMMITTED TO ROBUST TYPE COMPLIANCE AND MULTI-THREAD SECURE RUNTIMES</span>
          </div>
          <span className="hidden sm:inline">MATRIX_VER::5.0.1</span>
        </div>

      </div>
    </section>
  );
};
