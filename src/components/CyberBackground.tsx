import React, { useEffect, useRef, useState } from 'react';

interface Star {
  x: number; // 3D coordinates relative to center
  y: number;
  z: number;
  color: string;
  size: number;
  phase: number;
}

interface NebulaCloud {
  x: number;
  y: number;
  baseSize: number;
  color: string;
  driftX: number;
  driftY: number;
  seed: number;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
}

interface CyberBackgroundProps {
  scrollProgress: number; // 0 (start) to 1 (end)
  activeSection: number;  // 0 to 7
  mousePos: { x: number; y: number };
}

export const CyberBackground: React.FC<CyberBackgroundProps> = ({
  scrollProgress,
  activeSection,
  mousePos,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Mode switcher states
  const [sequenceValid, setSequenceValid] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  // High luxury interactive system state trackers stored in refs to run at persistent, lag-free 60FPS
  const starsRef = useRef<Star[]>([]);
  const nebulaCloudsRef = useRef<NebulaCloud[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  
  const scrollProgressRef = useRef(scrollProgress);
  const activeSectionRef = useRef(activeSection);
  
  // Interpolated smooth states for cinematic inertia
  const lerpedScrollProgressRef = useRef(scrollProgress);
  const scrollSpeedRef = useRef(0);
  const lastScrollProgressRef = useRef(scrollProgress);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // Update immediately upon props change
  useEffect(() => {
    scrollProgressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    mouseRef.current.targetX = mousePos.x;
    mouseRef.current.targetY = mousePos.y;
  }, [mousePos]);

  // Preloading image sequence
  useEffect(() => {
    let active = true;

    // A comprehensive set of schemas to try: testing multiple standard naming configurations and folder offsets
    const formatsToTest = [
      { prefix: '/assets/frames/frame_', padding: 3, ext: '.png' },
      { prefix: '/assets/frames/', padding: 4, ext: '.png' },
      { prefix: '/frames/frame_', padding: 3, ext: '.png' },
      { prefix: '/frames/', padding: 4, ext: '.png' },
      { prefix: '/assets/frames/frame_', padding: 1, ext: '.png' },
      { prefix: '/assets/0001', padding: 4, ext: '.png' },
      { prefix: '/assets/frame_', padding: 3, ext: '.png' },
      { prefix: '/assets/frame_', padding: 3, ext: '.jpg' },
      { prefix: '/assets/frame_', padding: 3, ext: '.jpeg' },
      { prefix: '/assets/frame_', padding: 3, ext: '.webp' },
    ];

    const testLoad = (src: string): Promise<boolean> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = src;
      });
    };

    const padIndex = (idx: number, padding: number) => {
      if (padding === 4) return String(idx).padStart(4, '0');
      if (padding === 3) return String(idx).padStart(3, '0');
      return String(idx);
    };

    const findValidSequence = async () => {
      for (const format of formatsToTest) {
        // Test loading both index 1 and index 0 as potential sequence starts
        const src1 = `${format.prefix}${padIndex(1, format.padding)}${format.ext}`;
        const src0 = `${format.prefix}${padIndex(0, format.padding)}${format.ext}`;
        
        const ok1 = await testLoad(src1);
        if (ok1 && active) return { prefix: format.prefix, padding: format.padding, ext: format.ext, startIdx: 1 };
        
        const ok0 = await testLoad(src0);
        if (ok0 && active) return { prefix: format.prefix, padding: format.padding, ext: format.ext, startIdx: 0 };
      }
      return null;
    };

    const loadAllFrames = async () => {
      const match = await findValidSequence();
      if (!match) {
        console.log('No cinematic frame sequence files found. Falling back to 3D Space & Gaseous Stars Canvas mode.');
        if (active) setSequenceValid(false);
        return;
      }

      console.log(`Cinematic frame sequence detected! Pattern: ${match.prefix}[padding ${match.padding}]${match.ext}`);
      const totalToLoad = 150; // Standard density search target (can scale up to find all available frames)
      let consecutiveFails = 0;
      const loadedImages: HTMLImageElement[] = [];

      // Load frames sequentially in a fast batch promise flow
      const loadPromises: Promise<HTMLImageElement | null>[] = [];
      
      for (let i = 0; i < totalToLoad; i++) {
        const idx = match.startIdx + i;
        const src = `${match.prefix}${padIndex(idx, match.padding)}${match.ext}`;
        
        loadPromises.push(new Promise<HTMLImageElement | null>((resolve) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = src;
        }));
      }

      const results = await Promise.all(loadPromises);
      const successfulFrames = results.filter((img): img is HTMLImageElement => img !== null);

      if (successfulFrames.length > 5 && active) {
        imagesRef.current = successfulFrames;
        setSequenceValid(true);
        console.log(`Successfully caching ${successfulFrames.length} custom animation frames. Active scroll scrubbing enabled!`);
      } else {
        console.log('Fewer than 5 frames loaded. Falling back to beautiful 3D particle star-travel vector mode.');
        if (active) setSequenceValid(false);
      }
    };

    loadAllFrames();

    return () => {
      active = false;
    };
  }, []);

  // Set up 3D Scene configurations (Calculated initially on load)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Initialize 3D Stars relative to a deep space fov coordinate system
    const initStars = () => {
      const arr: Star[] = [];
      const numStars = 500;
      const palette = ['#e0f7fa', '#ffffff', '#cfd8dc', '#18ffff', '#e0f2fe'];
      for (let i = 0; i < numStars; i++) {
        arr.push({
          x: (Math.random() - 0.5) * 3000,
          y: (Math.random() - 0.5) * 3000,
          z: Math.random() * 2000,
          color: palette[Math.floor(Math.random() * palette.length)],
          size: 0.6 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
        });
      }
      starsRef.current = arr;
    };

    // Initialize gaseous nebula clouds distributed across screenspace
    const initNebulae = () => {
      nebulaCloudsRef.current = [
        {
          x: width * 0.2,
          y: height * 0.4,
          baseSize: 450,
          color: 'rgba(6, 182, 212, 0.08)',
          driftX: 0.02,
          driftY: 0.015,
          seed: Math.random(),
        },
        {
          x: width * 0.8,
          y: height * 0.3,
          baseSize: 550,
          color: 'rgba(124, 58, 237, 0.09)',
          driftX: -0.01,
          driftY: 0.02,
          seed: Math.random() + 1,
        },
        {
          x: width * 0.5,
          y: height * 0.7,
          baseSize: 600,
          color: 'rgba(219, 39, 119, 0.05)',
          driftX: 0.015,
          driftY: -0.01,
          seed: Math.random() + 2,
        },
      ];
    };

    initStars();
    initNebulae();

    // Handle resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initNebulae();
    };
    window.addEventListener('resize', handleResize, { passive: true });

    let tick = 0;

    // Aspect cover calculator for drawing images nicely on full screens
    const drawImageCover = (c: CanvasRenderingContext2D, img: HTMLImageElement) => {
      const imgWidth = img.naturalWidth || img.width;
      const imgHeight = img.naturalHeight || img.height;
      if (!imgWidth || !imgHeight) return;

      const r = Math.max(width / imgWidth, height / imgHeight);
      const nw = imgWidth * r;
      const nh = imgHeight * r;
      const cx = (width - nw) / 2;
      const cy = (height - nh) / 2;

      c.drawImage(img, cx, cy, nw, nh);
    };

    // Core continuous drawing loop (Stable continuous 60FPS)
    const drawFrame = () => {
      tick++;

      // 1. SYSTEM LERP TRANSITIONS FOR PERFECT SMOOTH SCROLL SCRUBBING
      const targetScroll = scrollProgressRef.current;
      const activeSec = activeSectionRef.current;
      const progressDiff = targetScroll - lerpedScrollProgressRef.current;
      
      // Extremely low lerping factor (0.012) completely filters mouse wheel velocity clicks
      const spaceScrollLerp = 0.012;
      lerpedScrollProgressRef.current += progressDiff * spaceScrollLerp;

      // Track travel delta speed to fuel hyperspace warping effects
      const instSpeed = lerpedScrollProgressRef.current - lastScrollProgressRef.current;
      lastScrollProgressRef.current = lerpedScrollProgressRef.current;
      scrollSpeedRef.current += (instSpeed - scrollSpeedRef.current) * 0.08;

      // Parallax inertia for cursor vectors
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.02;
      mouse.y += (mouse.targetY - mouse.y) * 0.02;

      const mouseOffsetX = (mouse.x - width / 2) * 0.15;
      const mouseOffsetY = (mouse.y - height / 2) * 0.15;

      const currentLoc = lerpedScrollProgressRef.current;

      // check if sequence is loaded
      const hasSequence = imagesRef.current.length > 0;

      if (hasSequence) {
        // --- MODE A: HIGH PRESTIGE CONTROLLED FRAME SEQUENCE SCRUBBER ---
        ctx.clearRect(0, 0, width, height);

        // Map scroll location (0 to 1) linearly to cached array indexes
        const frameIndex = Math.min(
          imagesRef.current.length - 1,
          Math.max(0, Math.floor(currentLoc * (imagesRef.current.length - 1)))
        );

        const activeImg = imagesRef.current[frameIndex];
        if (activeImg && activeImg.complete) {
          drawImageCover(ctx, activeImg);
        } else {
          // Micro fallback if specific frames are still buffer loading
          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, width, height);
        }

      } else {
        // --- MODE B: INTERACTIVE CINEMATIC 3D PLANETS & STARFIELD ---
        ctx.fillStyle = '#020617';
        ctx.fillRect(0, 0, width, height);

        // a. Draw Shooters
        if (Math.random() < 0.012 && shootingStarsRef.current.length < 5) {
          shootingStarsRef.current.push({
            x: Math.random() * width,
            y: Math.random() * height * 0.4,
            length: 80 + Math.random() * 150,
            speed: 15 + Math.random() * 25,
            angle: Math.PI / 6 + Math.random() * (Math.PI / 12),
            opacity: 0.8 + Math.random() * 0.2,
          });
        }

        ctx.lineWidth = 1.5;
        const activeShooters = shootingStarsRef.current;
        for (let s = activeShooters.length - 1; s >= 0; s--) {
          const ss = activeShooters[s];
          const dx = Math.cos(ss.angle) * ss.speed;
          const dy = Math.sin(ss.angle) * ss.speed;
          
          ctx.beginPath();
          const strokeGrad = ctx.createLinearGradient(ss.x, ss.y, ss.x - dx * 1.5, ss.y - dy * 1.5);
          strokeGrad.addColorStop(0, `rgba(255, 255, 255, ${ss.opacity})`);
          strokeGrad.addColorStop(0.3, `rgba(6, 182, 212, ${ss.opacity * 0.6})`);
          strokeGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
          
          ctx.strokeStyle = strokeGrad;
          ctx.moveTo(ss.x, ss.y);
          ctx.lineTo(ss.x - Math.cos(ss.angle) * ss.length, ss.y - Math.sin(ss.angle) * ss.length);
          ctx.stroke();

          ss.x += dx;
          ss.y += dy;
          ss.opacity -= 0.022;

          if (ss.opacity <= 0 || ss.x > width + 100 || ss.y > height + 100) {
            activeShooters.splice(s, 1);
          }
        }

        // b. Gaseous space nebulae
        const nebulae = nebulaCloudsRef.current;
        nebulae.forEach((cloud, index) => {
          const driftX = Math.sin(tick * 0.001 * cloud.driftX) * 50;
          const driftY = Math.cos(tick * 0.001 * cloud.driftY) * 50;
          const scrollFactor = currentLoc * 300 * (index % 2 === 0 ? 1 : -1);
          const screenX = cloud.x + driftX + mouseOffsetX * (0.15 + index * 0.05);
          const screenY = cloud.y + driftY + mouseOffsetY * (0.15 + index * 0.05) - scrollFactor;

          let activeFadeMultiplier = 1.0;
          const distToSectionOneTwo = Math.abs(currentLoc - 0.24);
          if (distToSectionOneTwo < 0.28) {
            activeFadeMultiplier = 1.0 + (1.0 - distToSectionOneTwo / 0.28) * 1.8;
          } else {
            activeFadeMultiplier = 0.55;
          }

          const size = cloud.baseSize * (1.0 + currentLoc * 0.24);
          const nebulaGrad = ctx.createRadialGradient(screenX, screenY, size * 0.05, screenX, screenY, size);
          nebulaGrad.addColorStop(0, cloud.color.replace('0.0', (0.28 * activeFadeMultiplier).toFixed(3)));
          nebulaGrad.addColorStop(0.35, cloud.color.replace('0.0', (0.12 * activeFadeMultiplier).toFixed(3)));
          nebulaGrad.addColorStop(0.7, cloud.color.replace('0.0', (0.04 * activeFadeMultiplier).toFixed(3)));
          nebulaGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

          ctx.beginPath();
          ctx.arc(screenX, screenY, size, 0, Math.PI * 2);
          ctx.fillStyle = nebulaGrad;
          ctx.fill();
        });

        // c. Render 3D flying Starfield with scroll acceleration stretch lines
        const stars = starsRef.current;
        const warpEnergy = Math.min(1.0, Math.abs(scrollSpeedRef.current) * 180);

        stars.forEach((star) => {
          const constantSpeed = 0.22;
          const activeStarWarpSpeed = warpEnergy * 32.0;
          star.z -= (constantSpeed + activeStarWarpSpeed);

          if (star.z <= 10) {
            star.z = 2000;
            star.x = (Math.random() - 0.5) * 3000;
            star.y = (Math.random() - 0.5) * 3000;
          }

          const fov = 420;
          const projX = (star.x + mouseOffsetX * 0.08) * (fov / star.z) + width / 2;
          const projY = (star.y + mouseOffsetY * 0.08) * (fov / star.z) + height / 2;

          if (projX >= -50 && projX <= width + 50 && projY >= -50 && projY <= height + 50) {
            const distanceFade = Math.min(1.0, (2000 - star.z) / 450) * Math.min(1.0, star.z / 200);
            const twinkle = 0.55 + Math.sin(tick * 0.02 + star.phase) * 0.45;
            const starScale = (1.0 - star.z / 2000) * star.size * 1.8;

            if (warpEnergy > 0.01) {
              const histZ = star.z + activeStarWarpSpeed * 1.35;
              const histProjX = (star.x + mouseOffsetX * 0.08) * (fov / histZ) + width / 2;
              const histProjY = (star.y + mouseOffsetY * 0.08) * (fov / histZ) + height / 2;

              ctx.beginPath();
              const warpGradient = ctx.createLinearGradient(projX, projY, histProjX, histProjY);
              warpGradient.addColorStop(0, star.color);
              warpGradient.addColorStop(1, 'rgba(6, 182, 212, 0)');
              
              ctx.strokeStyle = warpGradient;
              ctx.lineWidth = Math.max(0.65, starScale * 0.7);
              ctx.moveTo(projX, projY);
              ctx.lineTo(histProjX, histProjY);
              ctx.stroke();
            } else {
              ctx.beginPath();
              ctx.arc(projX, projY, Math.max(0.5, starScale), 0, Math.PI * 2);
              ctx.fillStyle = star.color;
              ctx.globalAlpha = distanceFade * twinkle;
              ctx.fill();
              ctx.globalAlpha = 1.0;
            }
          }
        });

        // d. Earthlike Ice Giant Gas planet orbiting past camera (Sections 2 to 5)
        const planetBaseX = width * 0.72;
        const planetBaseY = height * 0.45;

        let planetScale = 0;
        let planetOpacity = 0;
        let planetOffsetY = 0;
        let planetOffsetX = 0;

        if (currentLoc > 0.12) {
          const pProgress = (currentLoc - 0.12) / 0.88;
          planetOpacity = Math.sin(pProgress * Math.PI);
          planetScale = 45 + Math.pow(pProgress, 1.4) * 220; 
          planetOffsetX = -Math.pow(pProgress, 1.1) * (width * 0.5);
          planetOffsetY = -Math.sin(pProgress * Math.PI) * 120 + (pProgress * height * 0.6);
        }

        if (planetScale > 1.5 && planetOpacity > 0.01) {
          const pX = planetBaseX + planetOffsetX + mouseOffsetX * 0.22;
          const pY = planetBaseY + planetOffsetY + mouseOffsetY * 0.22;
          
          ctx.save();

          const atmosphereSize = planetScale * 1.25;
          const atmosphereGlow = ctx.createRadialGradient(pX, pY, planetScale * 0.9, pX, pY, atmosphereSize);
          atmosphereGlow.addColorStop(0, 'rgba(6, 182, 212, 0.45)');
          atmosphereGlow.addColorStop(0.3, 'rgba(6, 182, 212, 0.22)');
          atmosphereGlow.addColorStop(0.7, 'rgba(37, 99, 235, 0.08)');
          atmosphereGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

          ctx.beginPath();
          ctx.arc(pX, pY, atmosphereSize, 0, Math.PI * 2);
          ctx.fillStyle = atmosphereGlow;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(pX, pY, planetScale, 0, Math.PI * 2);
          ctx.clip();

          ctx.fillStyle = '#0f172a';
          ctx.fillRect(pX - planetScale * 1.5, pY - planetScale * 1.5, planetScale * 3, planetScale * 3);

          const timeRotation = tick * 0.0016;
          ctx.strokeStyle = 'rgba(6, 182, 212, 0.28)';
          ctx.lineWidth = planetScale * 0.06;
          
          for (let b = -4; b <= 4; b++) {
            const latY = pY + b * (planetScale * 0.22);
            const wavePhase = timeRotation + b * 0.65;
            const latWidth = Math.sqrt(Math.max(0, planetScale * planetScale - (b * planetScale * 0.22) * (b * planetScale * 0.22)));

            ctx.beginPath();
            for (let sx = -latWidth; sx <= latWidth; sx += 5) {
              const worldX = pX + sx;
              const waveY = latY + Math.sin(sx * 0.02 + wavePhase) * (planetScale * 0.08);
              if (sx === -latWidth) {
                ctx.moveTo(worldX, waveY);
              } else {
                ctx.lineTo(worldX, waveY);
              }
            }
            ctx.stroke();
          }

          ctx.strokeStyle = 'rgba(6, 182, 212, 0.09)';
          ctx.lineWidth = 1.0;
          const gridRotPhase = tick * 0.0007;
          for (let g = 0; g < 12; g++) {
            const gridAngle = (g * Math.PI) / 12 + gridRotPhase;
            const ellipseWidth = Math.abs(planetScale * Math.sin(gridAngle));
            ctx.beginPath();
            ctx.ellipse(pX, pY, ellipseWidth, planetScale, 0, 0, Math.PI * 2);
            ctx.stroke();
          }

          const shadowX = pX - planetScale * 0.45;
          const shadowY = pY + planetScale * 0.45;
          const shadowGrad = ctx.createRadialGradient(shadowX, shadowY, planetScale * 0.3, shadowX, shadowY, planetScale * 2.1);
          shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
          shadowGrad.addColorStop(0.35, 'rgba(2, 6, 23, 0.28)');
          shadowGrad.addColorStop(0.60, 'rgba(2, 6, 23, 0.82)');
          shadowGrad.addColorStop(0.85, 'rgba(2, 6, 23, 0.98)');
          shadowGrad.addColorStop(1.0, 'rgba(2, 6, 23, 1.00)');

          ctx.beginPath();
          ctx.arc(pX, pY, planetScale * 1.05, 0, Math.PI * 2);
          ctx.fillStyle = shadowGrad;
          ctx.fill();

          ctx.restore();

          // e. Space Rings
          ctx.save();
          ctx.strokeStyle = 'rgba(6, 182, 212, 0.24)';
          ctx.lineWidth = planetScale * 0.12;

          const ringWidthX = planetScale * 2.3;
          const ringHeightY = planetScale * 0.45;
          const ringAngle = -Math.PI / 8;

          ctx.translate(pX, pY);
          ctx.rotate(ringAngle);

          const ringCol1 = ctx.createLinearGradient(-ringWidthX, 0, ringWidthX, 0);
          ringCol1.addColorStop(0, 'rgba(6, 182, 212, 0)');
          ringCol1.addColorStop(0.3, 'rgba(6, 182, 212, 0.18)');
          ringCol1.addColorStop(0.5, 'rgba(255, 255, 255, 0.35)');
          ringCol1.addColorStop(0.7, 'rgba(37, 99, 235, 0.18)');
          ringCol1.addColorStop(1, 'rgba(6, 182, 212, 0)');

          ctx.beginPath();
          ctx.ellipse(0, 0, ringWidthX, ringHeightY, 0, 0, Math.PI);
          ctx.strokeStyle = ringCol1;
          ctx.stroke();

          ctx.beginPath();
          ctx.ellipse(0, 0, ringWidthX * 0.85, ringHeightY * 0.85, 0, 0, Math.PI);
          ctx.strokeStyle = 'rgba(124, 58, 237, 0.15)';
          ctx.lineWidth = planetScale * 0.04;
          ctx.stroke();

          ctx.restore();
        }
      }

      // --- SHARED FOREGROUND HUD GRAPHIC METRICS OVERLAYS ---
      const labels = [
        "SECTOR_INIT_HERO",
        "SECTOR_BIO_SUMMARY",
        "SECTOR_TIMELINE_SERIES",
        "SECTOR_SKILLS_GRID",
        "SECTOR_FLAGS_COMPLIANCE",
        "SECTOR_CODE_SCHEMATICS",
        "SECTOR_ORBITAL_SPECTRUM",
        "SECTOR_CHAT_CONVERGENCE",
      ];
      const activeLabel = labels[activeSec] || "SECTOR_SYSTEM_CORES";

      ctx.fillStyle = 'rgba(6, 182, 212, 0.45)';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.fillText(`LOCATION: ${activeLabel} // DEPTH_COORD::${Math.floor(currentLoc * 10000)}m`, 32, height - 32);

      const laserY = (Math.sin(tick * 0.015) + 1) * 0.5 * height;
      ctx.fillStyle = 'rgba(6, 182, 212, 0.024)';
      ctx.fillRect(0, laserY, width, 1.5);

      animFrameId = requestAnimationFrame(drawFrame);
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [sequenceValid]);

  return (
    <canvas
      ref={canvasRef}
      id="cyber-space-canvas"
      className="fixed inset-0 pointer-events-none z-0 block w-full h-full bg-[#020617]"
      style={{ mixBlendMode: sequenceValid ? 'normal' : 'screen' }}
    />
  );
};
