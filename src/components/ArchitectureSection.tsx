import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ARCHITECTURE_NODES, ARCHITECTURE_CONNECTIONS } from '../data';
import { ArchitectureNode } from '../types';
import { Cloud, Database, MessageSquare, Shield, HardDrive, Cpu, Code, Terminal, Zap, Info, Play, CheckCircle } from 'lucide-react';

export const ArchitectureSection: React.FC = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('node-azure');
  const currentNode = ARCHITECTURE_NODES.find((node) => node.id === selectedNodeId) || ARCHITECTURE_NODES[0];

  // Map icon strings to Lucide components for strict type safety
  const renderNodeIcon = (iconName: string, active: boolean) => {
    const classStyle = `h-6 w-6 transition-transform ${active ? 'scale-110 text-cyan-400' : 'text-gray-400'}`;
    switch (iconName) {
      case 'Cloud': return <Cloud className={classStyle} />;
      case 'Database': return <Database className={classStyle} />;
      case 'MessageSquare': return <MessageSquare className={classStyle} />;
      case 'Shield': return <Shield className={classStyle} />;
      case 'HardDrive': return <HardDrive className={classStyle} />;
      case 'Cpu': return <Cpu className={classStyle} />;
      case 'Code': return <Code className={classStyle} />;
      case 'Terminal': return <Terminal className={classStyle} />;
      default: return <Cpu className={classStyle} />;
    }
  };

  // SVG positions mapped to represent a realistic, beautiful full-stack enterprise orchestration
  // Top level: Languages / triggers. Middle: Apps / gateways. Bottom: Broker / storage / vaults.
  const getNodeCoordinates = (nodeId: string) => {
    switch (nodeId) {
      case 'node-csharp': return { cx: '25%', cy: '15%' };
      case 'node-powershell': return { cx: '75%', cy: '15%' };
      case 'node-azure': return { cx: '50%', cy: '35%' };
      case 'node-apis': return { cx: '75%', cy: '45%' };
      case 'node-servicebus': return { cx: '20%', cy: '50%' };
      case 'node-keyvault': return { cx: '50%', cy: '65%' };
      case 'node-cosmos': return { cx: '20%', cy: '85%' };
      case 'node-storage': return { cx: '75%', cy: '85%' };
      default: return { cx: '50%', cy: '50%' };
    }
  };

  return (
    <section
      id="cloud-architecture"
      className="min-h-screen w-full flex flex-col justify-center py-20 px-6 md:px-12 relative overflow-hidden bg-black/60"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />

      <div className="max-w-6xl mx-auto w-full space-y-8 z-10">
        
        {/* Header Block */}
        <div className="text-left space-y-1">
          <span className="font-mono text-xs text-cyan-400 uppercase tracking-[0.2em] block">
            // SECTION_04: CLOUD ARCHITECTURE & WORKFLOW INTEGRITY
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Interconnected Cloud Systems
          </h2>
          <p className="text-gray-400 text-sm max-w-2xl select-text">
            Every software product operates within a live network. Click on any system hub in the interactive diagram 
            to inspect connectivity configurations, optimization tactics, and deep technical details.
          </p>
        </div>

        {/* Dynamic Panel Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Interconnected Live System SVG Diagram (Hologram Screen) */}
          <div className="lg:col-span-7 relative bg-black/85 border border-cyan-500/15 rounded-2xl p-6 h-[480px] flex items-center justify-center overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.02)]">
            
            {/* Holographic scanning grids */}
            <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:100%_8px] pointer-events-none opacity-50" />
            
            {/* Dynamic Connecting Lines SVG layer */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <defs>
                <linearGradient id="cyan-to-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id="purple-to-pink" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#ec4899" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              {ARCHITECTURE_CONNECTIONS.map((conn, idx) => {
                const posA = getNodeCoordinates(conn.from);
                const posB = getNodeCoordinates(conn.to);
                const isSelected = conn.from === selectedNodeId || conn.to === selectedNodeId;

                return (
                  <g key={idx}>
                    {/* Background Static Line */}
                    <line
                      x1={posA.cx}
                      y1={posA.cy}
                      x2={posB.cx}
                      y2={posB.cy}
                      stroke={isSelected ? 'url(#cyan-to-blue)' : 'rgba(59, 130, 246, 0.15)'}
                      strokeWidth={isSelected ? '2' : '1.2'}
                      className="transition-all duration-300"
                    />

                    {/* Animated Pulsing Data Dash packets */}
                    <line
                      x1={posA.cx}
                      y1={posA.cy}
                      x2={posB.cx}
                      y2={posB.cy}
                      stroke={isSelected ? '#00f0ff' : '#3b82f6'}
                      strokeWidth={isSelected ? '2.5' : '1.6'}
                      strokeDasharray="12 40"
                      strokeDashoffset="100"
                      className="animate-[dash_6s_linear_infinite]"
                      style={{
                        animationDuration: conn.status === 'pulsing' ? '3s' : '7s',
                        opacity: isSelected ? 0.95 : 0.45,
                      }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Float Node Buttons Over Layout */}
            {ARCHITECTURE_NODES.map((node) => {
              const coords = getNodeCoordinates(node.id);
              const isActive = node.id === selectedNodeId;

              return (
                <div
                  key={node.id}
                  style={{ left: coords.cx, top: coords.cy }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`h-11 w-11 sm:h-14 sm:w-14 rounded-xl flex items-center justify-center border-2 transition-all cursor-pointer relative ${
                      isActive
                        ? 'bg-cyan-950/80 border-cyan-400 shadow-[0_0_25px_rgba(0,240,255,0.4)]'
                        : 'bg-black/90 border-blue-500/20 hover:border-cyan-400/40'
                    }`}
                  >
                    {/* Ring Indicator */}
                    {isActive && (
                      <span className="absolute -inset-1.5 border border-cyan-400/30 rounded-2xl animate-ping opacity-60 pointer-events-none" />
                    )}
                    {renderNodeIcon(node.icon, isActive)}
                  </motion.button>

                  {/* Micro Labels */}
                  <span
                    className={`absolute top-full mt-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] px-1.5 py-0.5 rounded transition-all select-none ${
                      isActive
                        ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/20 scale-105 font-bold shadow-[0_2px_10px_rgba(0,0,0,0.8)]'
                        : 'text-gray-500 bg-black/40 border border-transparent'
                    }`}
                  >
                    {node.label}
                  </span>
                </div>
              );
            })}

            {/* Bottom-right diagram guidelines */}
            <div className="absolute bottom-3 left-4 flex gap-4 text-[9px] font-mono text-gray-500">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 bg-cyan-400 rounded-full animate-ping" />
                Active Node
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1 w-4 bg-blue-500/50 inline-block rounded" />
                Data Linkage (Asynchronous)
              </span>
            </div>

          </div>

          {/* Right Side: Detailed Configuration Card Sidebar */}
          <div className="lg:col-span-5 h-[480px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentNode.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="h-full bg-black/80 border border-blue-500/20 rounded-2xl p-6 relative flex flex-col justify-between"
              >
                <div>
                  {/* Card Section Header */}
                  <div className="flex justify-between items-start mb-4 border-b border-blue-500/15 pb-4">
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] text-cyan-400/70 block uppercase tracking-wider">
                        // CLOUD_SYSTEM::{currentNode.category.toUpperCase()}
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                        {currentNode.label}
                      </h3>
                    </div>
                    <div className="p-3 bg-cyan-950/30 border border-cyan-500/20 rounded-xl text-cyan-400">
                      {currentNode.icon === 'Cloud' && <Cloud className="h-6 w-6" />}
                      {currentNode.icon === 'Database' && <Database className="h-6 w-6" />}
                      {currentNode.icon === 'MessageSquare' && <MessageSquare className="h-6 w-6" />}
                      {currentNode.icon === 'Shield' && <Shield className="h-6 w-6" />}
                      {currentNode.icon === 'HardDrive' && <HardDrive className="h-6 w-6" />}
                      {currentNode.icon === 'Cpu' && <Cpu className="h-6 w-6" />}
                      {currentNode.icon === 'Code' && <Code className="h-6 w-6" />}
                      {currentNode.icon === 'Terminal' && <Terminal className="h-6 w-6" />}
                    </div>
                  </div>

                  {/* Summary Text Description */}
                  <p className="text-sm text-gray-300 leading-relaxed mb-5 select-text">
                    {currentNode.description}
                  </p>

                  {/* Bulleted Optimization List */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">
                      Automation & Implementation Metrics:
                    </span>
                    <div className="space-y-2.5">
                      {currentNode.details.map((detail, index) => (
                        <div key={index} className="flex items-start gap-2.5 text-xs text-gray-300 leading-normal select-text">
                          <CheckCircle className="h-4.5 w-4.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer System Diagnostic Tag */}
                <div className="mt-4 pt-4 border-t border-blue-500/10 flex justify-between items-center text-[10px] font-mono text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <Zap className="h-3 w-3 text-cyan-400 animate-bounce" />
                    <span>STATUS: ALL PATHS STABLE</span>
                  </div>
                  <span>NODE_ID::0X7F3{currentNode.id.substr(5, 4).toUpperCase()}</span>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
