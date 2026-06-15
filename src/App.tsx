/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import Lenis from "lenis";
import { ScrollFrameBackground } from "./components/ScrollFrameBackground";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { TimelineSection } from "./components/TimelineSection";
import { ArchitectureSection } from "./components/ArchitectureSection";
import { SkillsSection } from "./components/SkillsSection";
import { CertificationsSection } from "./components/CertificationsSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { GalaxySection } from "./components/GalaxySection";
import { ContactSection } from "./components/ContactSection";
import {
  Terminal,
  Network,
  Shield,
  Settings,
  Battery,
  Compass,
} from "lucide-react";

export default function App() {
  const TEST_SCROLL_BACKGROUND = false;
  if (TEST_SCROLL_BACKGROUND) {
    return (
      <>
        <ScrollFrameBackground />
        <div style={{ height: "4000px" }} />
      </>
    );
  }

  const [scrollProgress, setScrollProgress] = useState(0);

  // Initialize Lenis Smooth Scrolling Engine
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Premium smooth easing curve
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.8,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);
  const [activeSection, setActiveSection] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const sectionIds = [
    "hero-section",
    "about-me",
    "timeline-anchor",
    "skills-matrix",
    "certifications",
    "projects-showcase",
    "technology-galaxy",
    "contact-convergence",
  ];

  const hudLabels = [
    { label: "INITIAL", shortLabel: "HERO", id: "hero-section" },
    { label: "SUMMARY", shortLabel: "ABOUT", id: "about-me" },
    { label: "TIMELINE", shortLabel: "TIME", id: "timeline-checkpoint" },
    { label: "SKILLS_MTRX", shortLabel: "SKILLS", id: "skills-matrix" },
    { label: "COMPLIANCE", shortLabel: "FLAGS", id: "certifications" },
    { label: "SCHEMATICS", shortLabel: "CODE", id: "projects-showcase" },
    { label: "SPECTRUM", shortLabel: "ORBIT", id: "technology-galaxy" },
    { label: "CONVERGENCE", shortLabel: "CHAT", id: "contact-convergence" },
  ];

  // 1. MONITOR SCROLL PERCENTAGES
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (docHeight > 0) {
        const percent = Math.min(1.0, Math.max(0, scrollY / docHeight));
        setScrollProgress(percent);

        // Map section ids to scroll vertical offsets for exact active indices
        let currentActiveIdx = 0;
        let minDiff = Infinity;

        sectionIds.forEach((id, idx) => {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            const topOffsetDiff = Math.abs(rect.top);
            if (topOffsetDiff < minDiff) {
              minDiff = topOffsetDiff;
              currentActiveIdx = idx;
            }
          }
        });

        setActiveSection(currentActiveIdx);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. CAPTURE MOUSE VECTORS FOR ROTATIONAL INERTIA IN THE CANVAS
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Smooth scroll scroll handler
  const handleScrollToSection = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative bg-[#020617] text-slate-100 selection:bg-cyan-500 selection:text-black font-sans min-h-screen antialiased overflow-x-hidden">
      {/* 1. HIGH-PERFORMANCE NEURAL CANVAS BACKGROUND */}
      <ScrollFrameBackground
        framePath="/frames/"
        frameCount={240}
        easingFactor={0.06}
      />

      {/* 1B. BACKGROUND NEURAL NETWORK DESIGN LAYER OVERLAYS */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Grid Floor */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_100%,#000,transparent)] opacity-20" />

        {/* Glowing Nodes and Pulses */}
        <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />

        {/* Corner Decorations */}
        <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-slate-900 m-8" />
        <div className="absolute top-[40vh] left-0 w-4 h-32 border-l border-y border-slate-900" />
      </div>

      {/* 2. PERSISTENT FLOATING TELEMETRY CORNER BOXES (Atmospheric Theme Header) */}
      <header className="fixed top-0 left-0 w-full z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 px-6 py-4 flex items-center justify-between select-none">
        <div className="flex items-center gap-3 pl-2 md:pl-24">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-pulse"></span>
          <div className="space-y-0.5">
            <span className="font-mono text-[10px] tracking-widest text-cyan-400 block font-bold leading-none uppercase">
              System Online: CORE_GATEWAY_
              {hudLabels[activeSection]?.shortLabel || "HERO"}
            </span>
            <p className="text-[9px] text-slate-500 font-mono tracking-tight font-medium leading-none m-0">
              AUTHENTICATED: ANDREI COSCIUC // ENGINEER PROXIMA
            </p>
          </div>
        </div>

        {/* Level diagnostic metrics indicators */}
        <div className="flex items-center gap-4 text-[9px] font-mono text-slate-400">
          <div className="flex items-center gap-1.5 hidden sm:flex">
            <Settings className="h-3 w-3 text-cyan-500 animate-[spin_4s_linear_infinite]" />
            <span>HZ_TICK: 60FPS</span>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded text-cyan-400">
            <Battery className="h-3 w-3" />
            <span>SYS_STABLE: 100%</span>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-[8px] text-slate-500 uppercase font-mono leading-none font-bold">
              Location Hub
            </p>
            <p className="text-[10px] text-slate-300 font-bold tracking-tight leading-none mt-0.5">
              NODE-01 // AZURE
            </p>
          </div>
        </div>
      </header>

      {/* 3. LEFT SIDEBAR NAVIGATION RAIL (Atmospheric Immersive Media theme styling) */}
      <nav className="fixed left-0 top-0 h-screen w-20 border-r border-slate-800/80 flex flex-col items-center py-8 z-40 bg-slate-950/70 backdrop-blur-md hidden md:flex select-none">
        {/* Menu Logo at Top */}
        <div
          className="w-10 h-10 flex items-center justify-center mt-12 cursor-pointer hover:scale-110 transition-transform"
          onClick={() => handleScrollToSection("hero-section")}
        >
          <span className="text-white font-black text-xl tracking-tighter animate-pulse select-none">
            AC
          </span>
        </div>

        {/* Vertical List of Navigation Tabs */}
        <div className="flex flex-col gap-6 mt-12 w-full items-center">
          {hudLabels.map((item, idx) => {
            const isActive = idx === activeSection;

            return (
              <button
                key={item.id}
                onClick={() =>
                  handleScrollToSection(
                    item.id === "timeline-checkpoint"
                      ? "timeline-anchor"
                      : item.id,
                  )
                }
                className="group relative flex flex-col items-center py-2 cursor-pointer w-full text-center outline-none border-none bg-transparent hover:bg-transparent focus:outline-none focus:ring-0 active:outline-none select-none"
                style={{ WebkitTapHighlightColor: "transparent" }}
                title={item.label}
              >
                {/* Vertical labels tracking */}
                <div
                  className={`[writing-mode:vertical-rl] rotate-180 text-[10px] tracking-[0.3em] uppercase transition-all duration-300 font-mono ${
                    isActive
                      ? "text-cyan-400 font-black scale-110 drop-shadow-[0_0_10px_rgba(6,182,212,0.6)]"
                      : "text-slate-500 hover:text-slate-300 font-medium scale-100"
                  }`}
                >
                  {item.shortLabel}
                </div>

                {/* Micro visual connector dot */}
                <span
                  className={`w-1.5 h-1.5 rounded-full mt-2 transition-all duration-300 ${
                    isActive
                      ? "bg-cyan-400 scale-125 ring-2 ring-cyan-500/60"
                      : "bg-transparent group-hover:bg-slate-700"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Dynamic Fading visual baseline gradient */}
        <div className="mt-auto pointer-events-none flex flex-col items-center">
          <span className="font-mono text-[9px] text-slate-500 mb-2 font-bold tracking-tight">
            R: {Math.floor(scrollProgress * 100)}%
          </span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-cyan-500 to-transparent"></div>
        </div>
      </nav>

      {/* 4. MAIN SEQUENCE LAYOUTS WITH BALANCED ML-20 OFFSET */}
      <main className="relative z-10 w-full md:pl-20 overflow-hidden">
        {/* Hero Section (Start) */}
        <HeroSection onScrollToNext={() => handleScrollToSection("about-me")} />

        {/* About Me Details Section */}
        <AboutSection />

        {/* Experience Timeline Horizontal track index spacer */}
        <div id="timeline-anchor" className="relative">
          <div id="timeline-checkpoint" className="absolute top-[30vh]" />
          <TimelineSection />
        </div>

        {/* Cloud System Connections visual panel */}
        <ArchitectureSection />

        {/* Core Skills Tactical matrix */}
        <SkillsSection />

        {/* Secure Certifications Vault */}
        <CertificationsSection />

        {/* Portfolio projects grid */}
        <ProjectsSection />

        {/* Orbit galaxy canvas spectrum view */}
        <GalaxySection />

        {/* Convergence Contact console */}
        <ContactSection />
      </main>
    </div>
  );
}
