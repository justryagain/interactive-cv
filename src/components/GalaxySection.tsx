import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { TECH_GALAXY_NODES } from '../data';
import { Orbit, Compass, Activity, Sparkles, AlertCircle } from 'lucide-react';

export const GalaxySection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedNodeName, setSelectedNodeName] = useState<string>('Azure');
  const [selectedNodeTechGroup, setSelectedNodeTechGroup] = useState<string>('Central Infrastructure Cloud Core');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = 420);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = 420;
    };
    window.addEventListener('resize', handleResize);

    // Deep clones the orbit configuration states
    const items = TECH_GALAXY_NODES.map((node) => ({
      ...node,
      angle: node.angle,
    }));

    let mouse = { x: width / 2, y: height / 2, tx: width / 2, ty: height / 2 };
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - rect.left;
      mouse.ty = e.clientY - rect.top;
    };
    canvas.addEventListener('mousemove', handleMouseMove);

    let tick = 0;

    const render = () => {
      tick++;
      ctx.fillStyle = 'rgba(2, 4, 12, 0.15)';
      ctx.fillRect(0, 0, width, height);

      // Centered coordinate
      const centerX = width / 2;
      const centerY = height / 2;

      // Smooth mouse coordinates dampener
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      const mouseOffset = {
        x: (mouse.x - centerX) * 0.12,
        y: (mouse.y - centerY) * 0.12,
      };

      // Draw mathematical orbital target track paths
      ctx.lineWidth = 0.5;
      items.forEach((item) => {
        if (item.orbitRadius === 0) return;
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.035)';
        ctx.beginPath();
        ctx.ellipse(
          centerX + mouseOffset.x,
          centerY + mouseOffset.y,
          item.orbitRadius,
          item.orbitRadius * 0.5,
          0.3, // slight tilt angle
          0,
          Math.PI * 2
        );
        ctx.stroke();
      });

      // Animate orbits and draw connections
      items.forEach((item) => {
        // Increment angle
        item.angle += item.speed * 0.7;

        // Perspective ellipse calculations
        const rx = item.orbitRadius;
        const ry = item.orbitRadius * 0.5;
        const tilt = 0.3; // Ellipse landscape pitch rotation

        // Trigonometric rotation matrix
        const cosTilt = Math.cos(tilt);
        const sinTilt = Math.sin(tilt);
        const cosAngle = Math.cos(item.angle);
        const sinAngle = Math.sin(item.angle);

        // Radial vector projection
        const lx = rx * cosAngle;
        const ly = ry * sinAngle;

        // Apply matrix tilt rotation and mouse perspective shift
        const targetX = centerX + mouseOffset.x + (lx * cosTilt - ly * sinTilt);
        const targetY = centerY + mouseOffset.y + (lx * sinTilt + ly * cosTilt);

        // Check if cursor hover coordinates approximate node
        const dCursor = Math.hypot(mouse.tx - targetX, mouse.ty - targetY);
        const isHovered = dCursor < 35;

        if (isHovered && tick % 15 === 0) {
          setSelectedNodeName(item.name);
          // Set detailed tech description dynamically
          const detailStr =
            item.group === 'core'
              ? 'Central Infrastructure Cloud Core Database/State'
              : item.group === 'language'
              ? 'Primary OOP Strongly-Typed Backend Dialect'
              : item.group === 'infra'
              ? 'Configuration as Code / Operational Script Automation'
              : item.group === 'ai'
              ? 'Gemini LLM Integration / Automated Diagnostics Engine'
              : 'CI/CD Flow / Tooling Stack';
          setSelectedNodeTechGroup(detailStr);
        }

        // Connect back to previous outer orbital nodes dynamically with glowing beams
        items.forEach((sub) => {
          if (sub.id !== item.id && sub.orbitRadius > 0 && Math.abs(sub.orbitRadius - item.orbitRadius) < 80) {
            const subLx = sub.orbitRadius * Math.cos(sub.angle);
            const subLy = (sub.orbitRadius * 0.5) * Math.sin(sub.angle);
            const subX = centerX + mouseOffset.x + (subLx * cosTilt - subLy * sinTilt);
            const subY = centerY + mouseOffset.y + (subLx * sinTilt + subLy * cosTilt);

            const dist = Math.hypot(targetX - subX, targetY - subY);
            if (dist < 180) {
              ctx.lineWidth = 0.5;
              ctx.strokeStyle = `rgba(0, 240, 255, ${0.06 * (1 - dist / 180)})`;
              ctx.beginPath();
              ctx.moveTo(targetX, targetY);
              ctx.lineTo(subX, subY);
              ctx.stroke();
            }
          }
        });

        // Glowing node dots
        const sizeMultiplier = isHovered ? 1.4 : 1.0;
        const ptSize = Math.max(2, item.size * 0.35 * sizeMultiplier);

        ctx.shadowBlur = isHovered ? ptSize * 3.0 : ptSize;
        ctx.shadowColor = item.color;

        ctx.fillStyle = isHovered ? '#ffffff' : item.color;
        ctx.beginPath();
        ctx.arc(targetX, targetY, ptSize, 0, Math.PI * 2);
        ctx.fill();

        // Node labels
        ctx.shadowBlur = 0;
        ctx.fillStyle = isHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.6)';
        ctx.font = `${isHovered ? 'bold' : 'normal'} 10px "JetBrains Mono", monospace`;
        ctx.fillText(item.name, targetX + 10, targetY + 3);

        // Highlight active connections from core Azure node
        if (item.orbitRadius === 0) {
          // Inner solar pulse center glow representation
          ctx.beginPath();
          ctx.arc(targetX, targetY, 8 + Math.sin(tick * 0.05) * 3, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0, 240, 255, 0.15)';
          ctx.fill();
        }
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section
      id="technology-galaxy"
      className="min-h-screen w-full flex flex-col justify-center py-20 px-6 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center z-10">
        
        {/* Left column: Visual Interactive Canvas Galaxy viewport Frame */}
        <div className="lg:col-span-7 bg-black/85 border border-blue-500/15 rounded-2xl p-5 shadow-[0_4px_40px_rgba(0,0,0,0.8)] relative overflow-hidden">
          <div className="absolute top-3 left-4 flex items-center gap-1.5 font-mono text-[9px] text-cyan-400">
            <Orbit className="h-4 w-4 animate-spin" />
            <span>INTERACTIVE_ORBITAL_SIMULATOR::CORE</span>
          </div>

          <div className="absolute top-3 right-4 font-mono text-[8px] text-gray-500">
            SURROUND: 10_NODES_LIVE
          </div>

          {/* Core Interactive Canvas */}
          <div className="w-full h-[420px] rounded-xl flex items-center justify-center pt-4">
            <canvas ref={canvasRef} className="block w-full h-[420px] cursor-crosshair" />
          </div>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[9px] text-gray-500 text-center tracking-wider">
            [ HOVER ORBITING SYSTEMS TO ANALYZE TARGET DIAGNOSTICS IN SIDEBAR ]
          </div>
        </div>

        {/* Right column: Description Specifications readout log panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-1.5 text-left">
            <span className="font-mono text-xs text-blue-400 uppercase tracking-[0.2em] block">
              // SECTION_08: TECH SPECTRUM GALAXY
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
              Cloud Galaxy
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed select-text">
              My engineering stack behaves like an orbital solar network, centering around core Azure deployments 
              branching directly into scripting automation, strongly-typed languages, NoSQL relational models, and event channels.
            </p>
          </div>

          {/* Active focus terminal log */}
          <div className="bg-black/80 border border-cyan-500/20 rounded-xl p-5 font-mono shadow-[0_0_30px_rgba(0,240,255,0.02)] space-y-4">
            <div className="flex items-center gap-2 text-cyan-400 text-xs border-b border-cyan-500/10 pb-3">
              <Compass className="h-4 w-4 animate-bounce" />
              <span>ORBITAL_METADATA_EXTRACTOR</span>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider block">Currently Auditing:</span>
              <div className="text-xl font-bold text-white tracking-tight select-text">
                {selectedNodeName}
              </div>
            </div>

            <div className="space-y-1 bg-cyan-950/20 border border-cyan-500/5 p-3 rounded text-xs text-blue-300 leading-relaxed select-text">
              <div className="font-mono text-[10px] text-gray-400 select-none">// CATEGORY CLASSIFICATION:</div>
              <div>{selectedNodeTechGroup}</div>
            </div>

            <div className="text-[9px] text-gray-500 leading-normal flex items-start gap-1.5 pt-1">
              <AlertCircle className="h-4 w-4 text-cyan-400 shrink-0" />
              <span>
                Simulated systems communicate via asynchronous triggers. High-fidelity design coordinates track standard architectural alignments.
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
