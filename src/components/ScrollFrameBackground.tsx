import React, { useEffect, useRef, useState } from "react";

interface ScrollFrameBackgroundProps {
  /**
   * Optional custom video source path.
   * Can point to "/video.mp4", "/assets/video.mp4", or custom remote sources.
   */
  videoSrc?: string;
  /**
   * Premium easing factor for scrolling and camera tracking.
   * Leveraged in delta-time corrected momentum loops.
   */
  easingFactor?: number;
}

interface NeuralNode {
  x: number;
  y: number;
  z: number;
  baseSize: number;
  pulsePhase: number;
  pulseSpeed: number;
  brightness: number;
}

interface NeuralSynapse {
  fromIndex: number;
  toIndex: number;
  weight: number;
}

interface NeuralSignal {
  fromIndex: number;
  toIndex: number;
  progress: number; // 0 to 1
  speed: number;
}

export const ScrollFrameBackground: React.FC<ScrollFrameBackgroundProps> = ({
  videoSrc,
  easingFactor = 0.08, // Premium deceleration coefficient
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // System states
  const [isSequenceLoaded, setIsSequenceLoaded] = useState(false);
  const [isSequenceActive, setIsSequenceActive] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  // Image sequence refs
  const frameCount = 242;
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // Global coordinates and mouse vectors
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollPercentRef = useRef(0);
  const easedScrollPercentRef = useRef(0);

  // Sequence state variables
  const targetFrameRef = useRef(1);
  const easedFrameRef = useRef(1);

  // 3D Procedural Synapse elements
  const nodes = useRef<NeuralNode[]>([]);
  const synapses = useRef<NeuralSynapse[]>([]);
  const signals = useRef<NeuralSignal[]>([]);
  const cameraZ = useRef(0);
  const targetCameraZ = useRef(0);

  // Check prefers-reduced-motion media queries
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleMotionChange);
    return () => mediaQuery.removeEventListener("change", handleMotionChange);
  }, []);

  // Monitor mouse vectors for camera micro parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize coordinate metrics from centered viewport (-1.0 to +1.0 NDC space)
      mouseRef.current.targetX =
        (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      mouseRef.current.targetY =
        (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Sync scroll values
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (docHeight > 0) {
        scrollPercentRef.current = Math.min(
          1.0,
          Math.max(0, scrollTop / docHeight),
        );
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Initialize beautiful 3D synapses and neural nodes fallback structures
  const initProceduralNeuralNetwork = (width: number, height: number) => {
    const nodeCount = 55;
    const items: NeuralNode[] = [];

    // Distribute nodes randomly in a deep 3D viewport cube
    for (let i = 0; i < nodeCount; i++) {
      items.push({
        x: (Math.random() - 0.5) * 800,
        y: (Math.random() - 0.5) * 600,
        z: (Math.random() - 0.5) * 1000, // Deep Z coordinate extension
        baseSize: 1.5 + Math.random() * 3.5,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.015 + Math.random() * 0.02,
        brightness: 0.4 + Math.random() * 0.6,
      });
    }
    nodes.current = items;

    // Connect nodes within a tight 3D Euclidean distance window to form neural pathways
    const pathways: NeuralSynapse[] = [];
    const maxConnectDistance = 320;

    for (let i = 0; i < nodeCount; i++) {
      let connections = 0;
      for (let j = i + 1; j < nodeCount; j++) {
        if (connections >= 3) break; // Keep axon structures organic and light

        const dx = items[i].x - items[j].x;
        const dy = items[i].y - items[j].y;
        const dz = items[i].z - items[j].z;
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (distance < maxConnectDistance) {
          pathways.push({
            fromIndex: i,
            toIndex: j,
            weight: 0.35 + Math.random() * 0.65,
          });
          connections++;
        }
      }
    }
    synapses.current = pathways;

    // Inject active neural spark signals propagating across axons
    const activeSignals: NeuralSignal[] = [];
    for (let s = 0; s < 12; s++) {
      if (pathways.length > 0) {
        const path = pathways[Math.floor(Math.random() * pathways.length)];
        activeSignals.push({
          fromIndex: path.fromIndex,
          toIndex: path.toIndex,
          progress: Math.random(),
          speed: 0.006 + Math.random() * 0.012,
        });
      }
    }
    signals.current = activeSignals;
  };

  // Image Sequence Loading listeners
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];
    let hasError = false;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = `/frames/${i}.jpg`; // Using ultra-fast optimized JPEGs

      img.decode().then(() => {
        loadedCount++;
        // Activate sequence when we have a decent chunk loaded to ensure smoothness
        if (loadedCount >= frameCount * 0.25) {
          setIsSequenceLoaded(true);
          setIsSequenceActive(true);
        }
      }).catch(() => {
        hasError = true;
      });

      images[i] = img;
    }

    imagesRef.current = images;

    // Check fallback
    const fallbackTimer = setTimeout(() => {
      if (hasError && loadedCount === 0) {
        console.warn(
          "Image sequence failed. Engaging procedural canvas fallback.",
        );
        setIsSequenceActive(false);
      } else if (loadedCount > 0) {
        setIsSequenceLoaded(true);
        setIsSequenceActive(true);
      }
    }, 2000);

    return () => clearTimeout(fallbackTimer);
  }, []);

  // Main High-Intensity Animation and Synchronization Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animFrameId: number;
    let width = 0;
    let height = 0;

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;

      // Restructure canvas rendering targets to high density space
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = "100%";
      canvas.style.height = "100%";

      ctx.scale(dpr, dpr);

      // (Re)initialize nodes if first resize
      if (nodes.current.length === 0) {
        initProceduralNeuralNetwork(width, height);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });

    let lastTime = performance.now();

    const loop = (time: number) => {
      const elapsed = Math.min(100, time - lastTime);
      lastTime = time;

      const dtRatio = elapsed / 16.67; // Normalized frame step relative to 60Hz
      const adaptiveEasing = 1 - Math.pow(1 - easingFactor, dtRatio);

      // 1. EVALUATE MOUSE PARALLAX WITH CINEMATIC DECELLERATION
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * (0.05 * dtRatio);
      mouse.y += (mouse.targetY - mouse.y) * (0.05 * dtRatio);

      // 2. INTERPOLATE SCROLL METRICS
      // ZERO internal easing! We map 1:1 perfectly to Lenis to achieve Apple-level sync.
      easedScrollPercentRef.current = scrollPercentRef.current;

      // Clear the canvas first
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, width, height);

      // 3. RENDER BACKGROUND IMAGE SEQUENCE (IF ACTIVE)
      if (isSequenceActive && imagesRef.current.length > 0) {
        // --- MODE A: HIGH PERFORMANCE IMAGE SEQUENCE SEEKING ---
        // Direct, instantaneous mapping to the hardware-accelerated Lenis scroll percent
        const exactFrame = 1 + scrollPercentRef.current * (frameCount - 1);

        const frameBase = Math.min(frameCount, Math.max(1, Math.floor(exactFrame)));
        const frameNext = Math.min(frameCount, frameBase + 1);
        const fraction = exactFrame - Math.floor(exactFrame);

        const imgBase = imagesRef.current[frameBase];
        const imgNext = imagesRef.current[frameNext];

        if (imgBase && imgBase.complete) {
          // Draw the high-res image to cover the canvas
          const imgAspect = imgBase.width / imgBase.height;
          const canvasAspect = width / height;
          let drawWidth = width;
          let drawHeight = height;
          let drawX = 0;
          let drawY = 0;

          if (canvasAspect > imgAspect) {
            drawHeight = width / imgAspect;
            drawY = (height - drawHeight) / 2;
          } else {
            drawWidth = height * imgAspect;
            drawX = (width - drawWidth) / 2;
          }

          // Apply interactive 3D parallax transformation matrix directly to canvas
          const rotY = mouse.x * 2.5; // Degree tilt yaw
          const rotX = -mouse.y * 2.5; // Degree tilt pitch
          const transX = -mouse.x * 15; // Pixel drift X
          const transY = -mouse.y * 10; // Pixel drift Y

          canvas.style.transform = `perspective(1000px) scale(1.08) translate3d(${transX}px, ${transY}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg)`;

          // Draw base image fully opaque
          ctx.globalAlpha = 1.0;
          ctx.drawImage(imgBase, drawX, drawY, drawWidth, drawHeight);

          // Sub-frame crossfading for absolute zero-stutter smoothness
          if (imgNext && imgNext.complete && fraction > 0.001) {
            ctx.globalAlpha = fraction;
            ctx.drawImage(imgNext, drawX, drawY, drawWidth, drawHeight);
          }

          // Dim the entire video sequence uniformly so the glowing particles pop more
          ctx.globalAlpha = 0.35;
          ctx.fillStyle = "#020617";
          ctx.fillRect(0, 0, width, height);

          ctx.globalAlpha = 1.0;
        }
      }

      // 4. RENDER PROCEDURAL 3D NEURAL CONSTELLATION OVERLAY
      // This is now fully decoupled from the image sequence and renders ON TOP!


        // Map scroll indices directly to depth cameras zoom
        targetCameraZ.current = easedScrollPercentRef.current * 750; // Fly camera 750px deep
        cameraZ.current +=
          (targetCameraZ.current - cameraZ.current) * adaptiveEasing;

        const centerX = width / 2;
        const centerY = height / 2;
        const fov = 450; // Perspective depth field coefficient

        // Calculate dynamic rot based on time and cursor parallax
        const angleY = mouse.x * 0.08 + time * 0.00004; // Slightly faster but still calm
        const angleX = -mouse.y * 0.08;

        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);

        // Project 3D coordinate space down to 2D Screen Canvas
        const projectedNodes = nodes.current.map((n) => {
          // 1. Radial orbit yaw rotation around vertical Y-axis
          let x1 = n.x * cosY - n.z * sinY;
          let z1 = n.x * sinY + n.z * cosY;

          // 2. Pitch rotation around horizontal X-axis
          let y2 = n.y * cosX - z1 * sinX;
          let z2 = n.y * sinX + z1 * cosX;

          // 3. Factor in camera flying deep-focus coordinates
          let finalZ = z2 + 500 - cameraZ.current;

          // Infinite warping space safety: loop points reaching the camera back to outer depth
          if (finalZ < 15) {
            finalZ += 1000;
          } else if (finalZ > 1015) {
            finalZ -= 1000;
          }

          const scale = fov / finalZ;
          const sx = x1 * scale + centerX;
          const sy = y2 * scale + centerY;

          return {
            sx,
            sy,
            scale,
            finalZ,
            baseSize: n.baseSize,
            brightness: n.brightness,
            pulsePhase: n.pulsePhase,
          };
        });

        // Update pulsation phases of nodes
        nodes.current.forEach((n) => {
          n.pulsePhase += (n.pulseSpeed * 0.5) * dtRatio; // Slightly faster pulsing
        });

        // (Axons and Signals completely removed for a clean, floating-particle aesthetic)

        // Render synapses hubs (cell bodies)
        projectedNodes.forEach((node) => {
          if (node.finalZ < 25) return;

          const depthFade =
            Math.min(1.0, (1000 - node.finalZ) / 320) *
            Math.min(1.0, (node.finalZ - 10) / 100);
          if (depthFade <= 0) return;

          const pulseFactor = 0.85 + Math.sin(node.pulsePhase) * 0.15;
          const calculatedSize = Math.max(
            0.4,
            node.baseSize * node.scale * 0.22 * pulseFactor, // Boosted base size slightly
          );

          // Radial outer haze
          const glowSize = calculatedSize * 3.5;
          const neuronGlow = ctx.createRadialGradient(
            node.sx,
            node.sy,
            0.2,
            node.sx,
            node.sy,
            glowSize,
          );
          neuronGlow.addColorStop(
            0,
            `rgba(6, 182, 212, ${0.35 * depthFade * node.brightness})`, // Boosted glow core
          );
          neuronGlow.addColorStop(
            0.5,
            `rgba(59, 130, 246, ${0.15 * depthFade * node.brightness})`, // Boosted glow edge
          );
          neuronGlow.addColorStop(1, "rgba(0,0,0,0)");

          ctx.fillStyle = neuronGlow;
          ctx.beginPath();
          ctx.arc(node.sx, node.sy, glowSize, 0, Math.PI * 2);
          ctx.fill();

          // Core fiber body node
          ctx.fillStyle = `rgba(224, 242, 254, ${Math.min(1.0, depthFade * node.brightness * 1.5)})`; // Boosted core brightness
          ctx.beginPath();
          ctx.arc(node.sx, node.sy, calculatedSize, 0, Math.PI * 2);
          ctx.fill();
        });

      animFrameId = requestAnimationFrame(loop);
    };

    animFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [isSequenceActive, isReducedMotion, easingFactor]);

  return (
    <>
      {/* 1. Canvas Backdrop Layout (functions as main image sequence renderer AND fallback 3D synapse constellations) */}
      <canvas
        ref={canvasRef}
        id="scroll-frame-canvas"
        className={`fixed inset-0 w-full h-full object-cover z-0 pointer-events-none select-none bg-[#020617] transition-opacity duration-1000 will-change-transform opacity-100`}
        style={{
          filter: isSequenceActive
            ? "contrast(1.3) brightness(0.68) saturate(0.58) hue-rotate(-5deg)"
            : "contrast(1.22) brightness(0.72) saturate(0.65)",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
        }}
      />

      {/* 3. Cinematic Dark-Gradient Viewport Grates (Generates luxurious spacing and protects typographic visual readability) */}
      <div
        id="cinematic-radial-shield"
        className="fixed inset-0 z-[1] pointer-events-none select-none bg-[radial-gradient(circle_at_50%_35%,transparent_20%,#020617_92%)] opacity-85"
      />
      <div
        id="cinematic-linear-shield-y"
        className="fixed inset-0 z-[1] pointer-events-none select-none bg-gradient-to-t from-[#020617] via-[#020617]/10 to-[#020617]/85"
      />
      <div
        id="cinematic-linear-shield-x"
        className="fixed inset-0 z-[1] pointer-events-none select-none bg-gradient-to-r from-[#020617]/70 via-transparent to-[#020617]/70"
      />
    </>
  );
};
