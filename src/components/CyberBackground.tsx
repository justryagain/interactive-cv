import React, { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  size: number;
  color: string;
  name?: string;
  pulseSpeed?: number;
  pulsePhase?: number;
  clusterId?: number;
}

interface DataPacket {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  color: string;
}

interface AmbientSpark {
  x: number;
  y: number;
  z: number;
  speedX: number;
  speedY: number;
  speedZ: number;
  size: number;
  brightness: number;
  phase: number;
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

  // Core 3D engine elements stored in refs to maintain perfect 60FPS
  const nodesRef = useRef<Point3D[]>([]);
  const connectionsRef = useRef<{ from: number; to: number; intensity: number }[]>([]);
  const packetsRef = useRef<DataPacket[]>([]);
  const sparksRef = useRef<AmbientSpark[]>([]);
  const cameraRef = useRef({ x: 0, y: 0, z: -800, rx: 0, ry: 0 });
  const internalMouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // Persistent scrolling state tracking refs
  const scrollProgressRef = useRef(scrollProgress);
  const activeSectionRef = useRef(activeSection);
  const lerpedScrollProgressRef = useRef(scrollProgress);

  // Capture prop transitions immediately in refs to keep the main canvas loop seamless and reactive
  useEffect(() => {
    scrollProgressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  // Handle cursor movement interpolation
  useEffect(() => {
    internalMouseRef.current.targetX = mousePos.x;
    internalMouseRef.current.targetY = mousePos.y;
  }, [mousePos]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Initialize 3D Neural Nodes distributed in space
    const nodes: Point3D[] = [];
    const colors = [
      '#06b6d4', // Bright cyan
      '#3598db', // Cyber blue
      '#00ffff', // Electric teal
      '#0891b2', // Core cyan
      '#1e40af', // Deep blue
    ];

    // Section-specific neural cluster centers mapped exactly to the 8 system tabs
    const sectionHubs = [
      { x: 0, y: 0, z: 0 },         // 0: HERO (Center)
      { x: -300, y: 150, z: 300 },   // 1: ABOUT (Profile summary)
      { x: 300, y: -180, z: 600 },   // 2: TIME (Timeline historic track)
      { x: 500, y: 350, z: 900 },    // 3: SKILLS (Skills cognitive matrix)
      { x: -350, y: -350, z: 1200 }, // 4: FLAGS (Certifications)
      { x: 250, y: 200, z: 1500 },   // 5: CODE (Schematic Deployments)
      { x: 0, y: 0, z: 1800 },       // 6: ORBIT (Technology spectrum orbit)
      { x: 0, y: -450, z: 2100 },    // 7: CHAT (Contact Convergence)
    ];

    // Core gateway custom premium names matching each page menu item
    const gatewayNames = [
      "GATEWAY_HERO_INIT",
      "GATEWAY_ABOUT_SUMMARY",
      "GATEWAY_TIMELINE_TRACK",
      "GATEWAY_SKILLS_MATRIX",
      "GATEWAY_FLAGS_COMPLIANCE",
      "GATEWAY_CODE_SCHEMATICS",
      "GATEWAY_ORBIT_SPECTRUM",
      "GATEWAY_CHAT_CONVERGENCE",
    ];

    // Build dense clusters for each hub to form immersive 3D meshes
    sectionHubs.forEach((hub, idx) => {
      // 1. Central focal gateway node
      nodes.push({
        x: hub.x,
        y: hub.y,
        z: hub.z,
        baseX: hub.x,
        baseY: hub.y,
        baseZ: hub.z,
        size: 18 + Math.random() * 8, // Prominent hubs for geodesic drawing
        color: '#06b6d4',
        name: gatewayNames[idx] || `CORE_GATEWAY_0${idx + 1}`,
        pulseSpeed: 0.012 + Math.random() * 0.008,
        pulsePhase: Math.random() * Math.PI * 2,
        clusterId: idx,
      });

      // 2. High density satellites
      const satelliteCount = 15 + Math.floor(Math.random() * 5);
      for (let s = 0; s < satelliteCount; s++) {
        const radius = 100 + Math.random() * 210;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);

        const x = hub.x + radius * Math.sin(phi) * Math.cos(theta);
        const y = hub.y + radius * Math.sin(phi) * Math.sin(theta);
        const z = hub.z + radius * Math.cos(phi);

        nodes.push({
          x,
          y,
          z,
          baseX: x,
          baseY: y,
          baseZ: z,
          size: 2.8 + Math.random() * 4.8,
          color: colors[s % colors.length],
          pulseSpeed: 0.02 + Math.random() * 0.03,
          pulsePhase: Math.random() * Math.PI * 2,
          clusterId: idx,
        });
      }
    });

    // Generate physical connectivities
    const connections: { from: number; to: number; intensity: number }[] = [];
    const maxConnectionDistance = 330;

    for (let i = 0; i < nodes.length; i++) {
      const neighbours = nodes
        .map((node, idx) => ({ idx, dist: Math.hypot(node.x - nodes[i].x, node.y - nodes[i].y, node.z - nodes[i].z) }))
        .filter((item) => item.idx !== i)
        .sort((a, b) => a.dist - b.dist);

      // Connect up to 4 closest neighbors to create crystalline grids
      for (let k = 0; k < Math.min(4, neighbours.length); k++) {
        const target = neighbours[k];
        if (target.dist < maxConnectionDistance) {
          const alreadyLinked = connections.some(
            (c) => (c.from === i && c.to === target.idx) || (c.from === target.idx && c.to === i)
          );
          if (!alreadyLinked) {
            connections.push({
              from: i,
              to: target.idx,
              intensity: 0.20 + (1.0 - target.dist / maxConnectionDistance) * 0.60,
            });
          }
        }
      }
    }

    // Populate advanced Comet Data Packets sliding on connections
    const packets: DataPacket[] = [];
    const maxPackets = 60;
    for (let p = 0; p < maxPackets; p++) {
      const conn = connections[Math.floor(Math.random() * connections.length)];
      if (conn) {
        packets.push({
          fromIdx: conn.from,
          toIdx: conn.to,
          progress: Math.random(),
          speed: 0.0035 + Math.random() * 0.0085,
          color: nodes[conn.from].color,
        });
      }
    }

    // Seed continuous fine microscopic particles/sparks (Starfield atmospheric layer)
    const sparks: AmbientSpark[] = [];
    const maxSparks = 200;
    for (let s = 0; s < maxSparks; s++) {
      sparks.push({
        x: (Math.random() - 0.5) * 1800,
        y: (Math.random() - 0.5) * 1400,
        z: Math.random() * 3200,
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: (Math.random() - 0.5) * 0.35,
        speedZ: -0.15 - Math.random() * 0.55,
        size: 0.5 + Math.random() * 1.5,
        brightness: 0.20 + Math.random() * 0.60,
        phase: Math.random() * Math.PI * 2,
      });
    }

    nodesRef.current = nodes;
    connectionsRef.current = connections;
    packetsRef.current = packets;
    sparksRef.current = sparks;

    // 3D-to-2D Perspective projection matrix conversion
    const project = (pt: { x: number; y: number; z: number }, cam: typeof cameraRef.current) => {
      const dx = pt.x - cam.x;
      const dy = pt.y - cam.y;
      const dz = pt.z - cam.z;

      const cosX = Math.cos(cam.rx);
      const sinX = Math.sin(cam.rx);
      const cosY = Math.cos(cam.ry);
      const sinY = Math.sin(cam.ry);

      // Rotate around Y Axis (Yaw)
      const x1 = dx * cosY - dz * sinY;
      const z1 = dx * sinY + dz * cosY;

      // Rotate around X Axis (Pitch)
      const y2 = dy * cosX - z1 * sinX;
      const z2 = dy * sinX + z1 * cosX;

      const fov = 460; 
      if (z2 <= 20) return null; 

      const scale = fov / z2;
      const screenX = width / 2 + x1 * scale;
      const screenY = height / 2 + y2 * scale;

      return {
        x: screenX,
        y: screenY,
        scale,
        depth: z2,
      };
    };

    let tick = 0;

    // HIGH PERFORMANCE SINGLE-LOOP RENDER FRAME
    const render = () => {
      tick++;

      // Deep atmospheric space background tone
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, width, height);

      // Fetch live reactive state targets from refs
      const targetScrollProgress = scrollProgressRef.current;
      const activeSec = activeSectionRef.current;

      // Slower, luxurious scroll interpolation damping to prevent rapid scroll jumps (Cinematic Easing)
      const scrollLerpFactor = 0.012;
      lerpedScrollProgressRef.current += (targetScrollProgress - lerpedScrollProgressRef.current) * scrollLerpFactor;

      // Mouse drag vectors interpolation
      const mouse = internalMouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.07;
      mouse.y += (mouse.targetY - mouse.y) * 0.07;

      // 1. CALCULATE CAMERA MOVEMENT THREADED BY SMOOTHENED SCROLL
      const currentScrollIndex = lerpedScrollProgressRef.current * (sectionHubs.length - 1);
      const baseIndex = Math.floor(currentScrollIndex);
      const nextIndex = Math.ceil(currentScrollIndex);
      const interpFactor = currentScrollIndex - baseIndex;

      const baseHub = sectionHubs[baseIndex] || sectionHubs[0];
      const nextHub = sectionHubs[nextIndex] || baseHub;

      // Gentle coordinate path calculations between hubs
      const camTargetX = baseHub.x + (nextHub.x - baseHub.x) * interpFactor;
      const camTargetY = baseHub.y + (nextHub.y - baseHub.y) * interpFactor;
      const camTargetZ = (baseHub.z + (nextHub.z - baseHub.z) * interpFactor) - 340;

      const cam = cameraRef.current;
      // Interpolate camera slowly to completely smooth out scroll-wheel speed bursts
      cam.x += (camTargetX - cam.x) * 0.045;
      cam.y += (camTargetY - cam.y) * 0.045;
      cam.z += (camTargetZ - cam.z) * 0.045;

      // Subtle breathing oscillations
      const breathYaw = Math.sin(tick * 0.004) * 22;
      const breathPitch = Math.cos(tick * 0.0035) * 16;
      const mouseOffsetLimitX = (mouse.x - width / 2) * 0.45;
      const mouseOffsetLimitY = (mouse.y - height / 2) * 0.35;

      const activeCam = {
        x: cam.x + breathYaw + mouseOffsetLimitX * 0.18,
        y: cam.y + breathPitch + mouseOffsetLimitY * 0.18,
        z: cam.z,
        rx: (mouseOffsetLimitY * -0.0001) + Math.sin(tick * 0.002) * 0.012,
        ry: (mouseOffsetLimitX * -0.0001) + Math.cos(tick * 0.0015) * 0.012,
      };

      // 2. DRAW STARFIELD AMBIENT DUST
      const fineSparks = sparksRef.current;
      fineSparks.forEach((spark) => {
        if (spark.z <= activeCam.z) {
          spark.z = activeCam.z + 2100 + Math.random() * 500;
          spark.x = activeCam.x + (Math.random() - 0.5) * 1800;
          spark.y = activeCam.y + (Math.random() - 0.5) * 1400;
        }

        const proj = project(spark, activeCam);
        if (proj) {
          const depthFadeValue = Math.max(0, 1 - proj.depth / 1900);
          const flickerOscillation = spark.brightness * (0.6 + Math.sin(tick * 0.035 + spark.phase) * 0.4);
          
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, spark.size * proj.scale * 1.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(6, 182, 212, ${flickerOscillation * depthFadeValue})`;
          ctx.fill();
        }

        spark.z += spark.speedZ;
        spark.x += spark.speedX;
        spark.y += spark.speedY;
      });

      // 3. ANIMATE NODES ORBITAL DRIFTS
      const loadedNodes = nodesRef.current;
      loadedNodes.forEach((node) => {
        node.x = node.baseX + Math.sin(tick * 0.0035 + node.pulsePhase!) * 20;
        node.y = node.baseY + Math.cos(tick * 0.004 + node.pulsePhase!) * 20;
        node.z = node.baseZ + Math.sin(tick * 0.0025 + node.pulsePhase!) * 14;
      });

      // 4. ADVANCED CRYSTAL TRIANGULATION MESH FLUX
      ctx.lineWidth = 0.5;
      const hubsCount = sectionHubs.length;
      for (let c = 0; c < hubsCount; c++) {
        if (Math.abs(sectionHubs[c].z - activeCam.z) > 1300) continue;

        const clusterNodesIndices: number[] = [];
        for (let i = 0; i < loadedNodes.length; i++) {
          if (loadedNodes[i].clusterId === c) {
            clusterNodesIndices.push(i);
          }
        }

        const size = clusterNodesIndices.length;
        for (let i = 0; i < size; i++) {
          const idxA = clusterNodesIndices[i];
          const nodeA = loadedNodes[idxA];
          const projA = project(nodeA, activeCam);
          if (!projA) continue;

          for (let j = i + 1; j < size; j++) {
            const idxB = clusterNodesIndices[j];
            const nodeB = loadedNodes[idxB];
            const distAB = Math.hypot(nodeA.x - nodeB.x, nodeA.y - nodeB.y, nodeA.z - nodeB.z);
            if (distAB > 250) continue;

            const projB = project(nodeB, activeCam);
            if (!projB) continue;

            for (let k = j + 1; k < size; k++) {
              const idxC = clusterNodesIndices[k];
              const nodeC = loadedNodes[idxC];

              const distAC = Math.hypot(nodeA.x - nodeC.x, nodeA.y - nodeC.y, nodeA.z - nodeC.z);
              const distBC = Math.hypot(nodeB.x - nodeC.x, nodeB.y - nodeC.y, nodeB.z - nodeC.z);

              if (distAC < 250 && distBC < 250) {
                const projC = project(nodeC, activeCam);
                if (!projC) continue;

                const avgDist = (distAB + distAC + distBC) / 3;
                const distRatio = Math.max(0, 1.0 - avgDist / 250);
                const averageDepth = (projA.depth + projB.depth + projC.depth) / 3;
                const depthFade = Math.max(0, 1.0 - averageDepth / 1500);

                let faceOpacity = 0.05 * distRatio * depthFade;
                // If it is client Hub 0 (Hero page), reduce its brightness significantly to enforce perfect visual clarity
                if (c === 0) {
                  faceOpacity *= 0.12; 
                }

                if (faceOpacity > 0.005) {
                  ctx.beginPath();
                  ctx.moveTo(projA.x, projA.y);
                  ctx.lineTo(projB.x, projB.y);
                  ctx.lineTo(projC.x, projC.y);
                  ctx.closePath();

                  ctx.fillStyle = c === activeSec
                    ? `rgba(6, 182, 212, ${faceOpacity * 1.5})`
                    : `rgba(37, 99, 235, ${faceOpacity * 0.75})`;
                  ctx.fill();
                }
              }
            }
          }
        }
      }

      // 5. DRAW CONCENTRIC NEON GLOW-TUBE GLASS AXONS (Dual-Pass)
      const loadedConnections = connectionsRef.current;
      loadedConnections.forEach((conn) => {
        const fromPt = loadedNodes[conn.from];
        const toPt = loadedNodes[conn.to];

        const projA = project(fromPt, activeCam);
        const projB = project(toPt, activeCam);

        if (projA && projB) {
          const averageDepth = (projA.depth + projB.depth) / 2;
          const depthFadeRatio = Math.max(0, 1 - averageDepth / 1500);

          if (depthFadeRatio > 0.01) {
            let relativeAlpha = depthFadeRatio * conn.intensity * 0.18;
            
            // Make Hero neural network lines extremely dark/subtle to contrast properly with Name & Intro
            if (fromPt.clusterId === 0 || toPt.clusterId === 0) {
              relativeAlpha *= 0.15;
            }

            const inActiveWorkspace = fromPt.clusterId === activeSec || toPt.clusterId === activeSec;
            if (inActiveWorkspace && fromPt.clusterId !== 0) {
              relativeAlpha = Math.min(0.38, relativeAlpha * 1.6);
            }

            // PASS 1: Broad semi-transparent ambient glass-sheath tube glow
            ctx.beginPath();
            ctx.moveTo(projA.x, projA.y);
            ctx.lineTo(projB.x, projB.y);
            ctx.lineWidth = inActiveWorkspace && fromPt.clusterId !== 0 ? 4.5 : 2.5;
            ctx.strokeStyle = hexToRgba(fromPt.color, relativeAlpha * 0.35);
            ctx.stroke();

            // PASS 2: Super sharp high-brightness internal copper core stream
            ctx.beginPath();
            ctx.moveTo(projA.x, projA.y);
            ctx.lineTo(projB.x, projB.y);
            const connectionGradient = ctx.createLinearGradient(projA.x, projA.y, projB.x, projB.y);
            connectionGradient.addColorStop(0, hexToRgba(fromPt.color, relativeAlpha * 0.8));
            connectionGradient.addColorStop(1, hexToRgba(toPt.color, relativeAlpha * 0.8));
            ctx.lineWidth = inActiveWorkspace && fromPt.clusterId !== 0 ? 0.85 : 0.45;
            ctx.strokeStyle = connectionGradient;
            ctx.stroke();
          }
        }
      });

      // 6. PROCESS FLUID DATA COMET SIGNAL RIPPLES
      const loadedPackets = packetsRef.current;
      loadedPackets.forEach((packet) => {
        packet.progress += packet.speed;
        if (packet.progress >= 1.0) {
          packet.progress = 0;
          const currentBranches = loadedConnections.filter(
            (c) => c.from === packet.toIdx || c.to === packet.toIdx
          );
          if (currentBranches.length > 0) {
            const nextPath = currentBranches[Math.floor(Math.random() * currentBranches.length)];
            packet.fromIdx = packet.toIdx;
            packet.toIdx = nextPath.from === packet.toIdx ? nextPath.to : nextPath.from;
          } else {
            packet.progress = Math.random();
          }
        }

        const startNode = loadedNodes[packet.fromIdx];
        const endNode = loadedNodes[packet.toIdx];

        // Soften comets on the Hero network so they don't flare on dark backdrop
        if (startNode.clusterId === 0) return;

        const pkX = startNode.x + (endNode.x - startNode.x) * packet.progress;
        const pkY = startNode.y + (endNode.y - startNode.y) * packet.progress;
        const pkZ = startNode.z + (endNode.z - startNode.z) * packet.progress;

        const proj = project({ x: pkX, y: pkY, z: pkZ }, activeCam);
        if (proj) {
          const depthFadeValue = Math.max(0, 1 - proj.depth / 1500);
          if (depthFadeValue > 0.02) {
            const baseRadius = Math.max(1.6, 3.4 * proj.scale);

            // Glowing tail trailing back onto the wire
            const projStart = project(startNode, activeCam);
            if (projStart) {
              const trailGradient = ctx.createLinearGradient(proj.x, proj.y, projStart.x, projStart.y);
              trailGradient.addColorStop(0, hexToRgba(packet.color, 0.95 * depthFadeValue));
              trailGradient.addColorStop(0.45, hexToRgba(packet.color, 0.25 * depthFadeValue));
              trailGradient.addColorStop(1.0, 'rgba(0,0,0,0)');

              ctx.beginPath();
              ctx.moveTo(proj.x, proj.y);
              ctx.lineTo(
                proj.x + (projStart.x - proj.x) * Math.min(packet.progress, 0.20),
                proj.y + (projStart.y - proj.y) * Math.min(packet.progress, 0.20)
              );
              ctx.lineWidth = baseRadius * 1.6;
              ctx.strokeStyle = trailGradient;
              ctx.stroke();
            }

            // High brightness comet center
            ctx.beginPath();
            ctx.arc(proj.x, proj.y, baseRadius, 0, Math.PI * 2);
            ctx.shadowBlur = baseRadius * 4.5;
            ctx.shadowColor = packet.color;
            ctx.fillStyle = '#ffffff';
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      });

      // 7. RENDERING HUBS (As Rotating Geodesic Spheres) & SATELLITE NODES
      loadedNodes.forEach((node) => {
        const proj = project(node, activeCam);
        if (!proj) return;

        const depthFadeValue = Math.max(0, 1 - proj.depth / 1500);
        if (depthFadeValue <= 0.01) return;

        // Apply severe darken factor on Hero network elements for ultimate high-end page contrast
        let finalDepthFade = depthFadeValue;
        if (node.clusterId === 0) {
          finalDepthFade *= 0.16;
        }

        const centerRadius = Math.max(1.5, node.size * proj.scale);
        const noisePulseValue = 1.0 + Math.sin(tick * node.pulseSpeed! + node.pulsePhase!) * 0.15;

        // Draw live status coordinates and labels
        if (node.name && proj.scale > 0.42) {
          // Keep label visibility dim/readable
          ctx.fillStyle = node.clusterId === 0 ? 'rgba(255, 255, 255, 0.20)' : 'rgba(255, 255, 255, 0.45)';
          ctx.font = `bold ${Math.floor(9.5 * proj.scale)}px "JetBrains Mono", monospace`;
          ctx.fillText(`[ ${node.name} ]`, proj.x + centerRadius + 10, proj.y + 2);

          ctx.fillStyle = node.clusterId === 0 ? 'rgba(6, 182, 212, 0.10)' : 'rgba(6, 182, 212, 0.30)';
          ctx.font = `500 ${Math.floor(6.5 * proj.scale)}px "JetBrains Mono", monospace`;
          ctx.fillText(`SEC_V_COORD::[X:${Math.floor(node.x)} Y:${Math.floor(node.y)} Z:${Math.floor(node.z)}]`, proj.x + centerRadius + 10, proj.y + 11);
        }

        // Draw node item based on type
        if (node.name) {
          // --- MASTER CORE HUB: ROTATING 3D WIREFRAME GEODESIC SPHERE ---
          const globTick = tick * 0.016 + node.pulsePhase!;
          ctx.strokeStyle = hexToRgba(node.color, finalDepthFade * 0.7);
          ctx.lineWidth = 1.2;

          // Pass 1: Circular boundary ring
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, centerRadius, 0, Math.PI * 2);
          ctx.stroke();

          // Pass 2: Rotating longitudinal ellipses forming the wire cage
          const ellipseCount = 4;
          for (let e = 0; e < ellipseCount; e++) {
            const rot = globTick + (e * Math.PI) / ellipseCount;
            const xRadius = centerRadius * Math.sin(rot);
            const yRadius = centerRadius;
            
            ctx.beginPath();
            ctx.ellipse(proj.x, proj.y, Math.abs(xRadius), yRadius, 0, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Pass 3: Horizontally stacked latitude ellipses
          const latitudeLines = [-0.5, 0, 0.5];
          latitudeLines.forEach((yPct) => {
            const h = centerRadius * yPct;
            const rLat = centerRadius * Math.sqrt(1 - yPct * yPct);
            ctx.beginPath();
            ctx.ellipse(proj.x, proj.y + h, rLat, rLat * 0.28, 0, 0, Math.PI * 2);
            ctx.stroke();
          });

          // Outer bloom halo aura
          ctx.beginPath();
          const pGlow = centerRadius * 2.3 * noisePulseValue;
          const masterGlow = ctx.createRadialGradient(proj.x, proj.y, centerRadius * 0.1, proj.x, proj.y, pGlow);
          masterGlow.addColorStop(0, hexToRgba(node.color, finalDepthFade * 0.45));
          masterGlow.addColorStop(0.4, hexToRgba(node.color, finalDepthFade * 0.12));
          masterGlow.addColorStop(1.0, 'rgba(0,0,0,0)');
          ctx.arc(proj.x, proj.y, pGlow, 0, Math.PI * 2);
          ctx.fillStyle = masterGlow;
          ctx.fill();

          // Spark central core focal point inside the wire cage
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, centerRadius * 0.28, 0, Math.PI * 2);
          ctx.fillStyle = node.clusterId === 0 ? 'rgba(255, 255, 255, 0.25)' : '#ffffff';
          ctx.shadowBlur = node.clusterId === 0 ? 2 : 12;
          ctx.shadowColor = node.color;
          ctx.fill();
          ctx.shadowBlur = 0;

        } else {
          // --- SATELLITE PLAIN NODE ---
          ctx.beginPath();
          const glowRadius = centerRadius * 2.2 * noisePulseValue;
          const auraGrad = ctx.createRadialGradient(proj.x, proj.y, centerRadius * 0.1, proj.x, proj.y, glowRadius);
          auraGrad.addColorStop(0, hexToRgba(node.color, finalDepthFade * 0.35));
          auraGrad.addColorStop(0.35, hexToRgba(node.color, finalDepthFade * 0.08));
          auraGrad.addColorStop(1.0, 'rgba(0,0,0,0)');

          ctx.arc(proj.x, proj.y, glowRadius, 0, Math.PI * 2);
          ctx.fillStyle = auraGrad;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(proj.x, proj.y, centerRadius * 0.50, 0, Math.PI * 2);
          ctx.fillStyle = node.clusterId === 0 ? 'rgba(255, 255, 255, 0.25)' : '#ffffff';
          ctx.globalAlpha = finalDepthFade * 0.95;
          ctx.fill();
          ctx.globalAlpha = 1.0;

          ctx.beginPath();
          ctx.arc(proj.x, proj.y, centerRadius * 0.50, 0, Math.PI * 2);
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = node.color;
          ctx.stroke();
        }
      });

      // 8. INTERACTIVE MOUSE PLEIADES / CORE SPIDER THREAD GRAPH
      const maxMouseConnectionDistance = 180;
      const connectedNodesToMouseCount = 5;

      const closestScreenNodes = loadedNodes
        .map((n) => {
          const proj = project(n, activeCam);
          if (!proj) return null;
          return {
            node: n,
            screenX: proj.x,
            screenY: proj.y,
            dist: Math.hypot(proj.x - mouse.x, proj.y - mouse.y),
            depth: proj.depth,
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null && item.dist < maxMouseConnectionDistance)
        .sort((a, b) => a.dist - b.dist);

      closestScreenNodes.slice(0, connectedNodesToMouseCount).forEach((item) => {
        const mouseProximityOpacity = (1.0 - item.dist / maxMouseConnectionDistance) * 0.45;
        const averageDepthFade = Math.max(0, 1.0 - item.depth / 1500);
        
        let finalAlpha = mouseProximityOpacity * averageDepthFade;
        // Do not make high-intensity web connections in the first page (Hero)
        if (item.node.clusterId === 0) {
          finalAlpha *= 0.15;
        }

        if (finalAlpha > 0.02) {
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(item.screenX, item.screenY);

          const mouseConnectionGrad = ctx.createLinearGradient(mouse.x, mouse.y, item.screenX, item.screenY);
          mouseConnectionGrad.addColorStop(0, `rgba(6, 182, 212, ${finalAlpha})`);
          mouseConnectionGrad.addColorStop(0.5, `rgba(6, 182, 212, ${finalAlpha * 0.45})`);
          mouseConnectionGrad.addColorStop(1.0, hexToRgba(item.node.color, finalAlpha * 0.1));

          ctx.lineWidth = 0.55;
          ctx.strokeStyle = mouseConnectionGrad;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(item.screenX, item.screenY, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = '#06b6d4';
          ctx.shadowBlur = item.node.clusterId === 0 ? 0 : 4;
          ctx.shadowColor = '#06b6d4';
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []); // Static empty mount array guarantees perfect loop integrity!

  // Safe Hexadecimal conversion helper
  const hexToRgba = (hex: string, alpha: number): string => {
    let cleanHex = hex.replace('#', '');
    if (cleanHex.length === 3) {
      cleanHex = cleanHex.split('').map((c) => c + c).join('');
    }
    const rawVal = parseInt(cleanHex, 16);
    const r = (rawVal >> 16) & 255;
    const g = (rawVal >> 8) & 255;
    const b = rawVal & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  return (
    <canvas
      ref={canvasRef}
      id="cyber-space-canvas"
      className="fixed inset-0 pointer-events-none z-0 block w-full h-full bg-[#020617]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};
