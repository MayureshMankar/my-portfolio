import React, { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

const HeroInteractive: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 500;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;

    // Generate evenly spaced Fibonacci sphere points (outer delicate shell)
    const shellCount = 130;
    const shellRadius = 158;
    const shellPoints: Point3D[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < shellCount; i++) {
      const y = 1 - (i / (shellCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      shellPoints.push({
        x: Math.cos(theta) * r * shellRadius,
        y: y * shellRadius,
        z: Math.sin(theta) * r * shellRadius,
      });
    }

    // Inner nested cube vertices + edges (sculptural geometric core)
    const makeCube = (half: number): { verts: Point3D[]; edges: Array<[number, number]> } => {
      const verts: Point3D[] = [
        { x: -half, y: -half, z: -half },
        { x: half, y: -half, z: -half },
        { x: half, y: half, z: -half },
        { x: -half, y: half, z: -half },
        { x: -half, y: -half, z: half },
        { x: half, y: -half, z: half },
        { x: half, y: half, z: half },
        { x: -half, y: half, z: half },
      ];
      const edges: Array<[number, number]> = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7],
      ];
      return { verts, edges };
    };

    const outerCube = makeCube(74);
    const innerCube = makeCube(40);

    // Subtle tilted orbital ring descriptors
    const rings = [
      { radius: 196, tiltX: 1.18, tiltZ: 0.35, speed: 0.32, alpha: 0.24 },
      { radius: 184, tiltX: 0.72, tiltZ: -0.62, speed: -0.24, alpha: 0.16 },
      { radius: 172, tiltX: 1.48, tiltZ: 0.92, speed: 0.19, alpha: 0.12 },
    ];

    // Rotation state with smooth pointer influence
    let rotX = 0.42;
    let rotY = 0;
    let targetMx = 0;
    let targetMy = 0;
    let mx = 0;
    let my = 0;
    let frameId = 0;
    let time = 0;

    const handleMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMx = ((e.clientX - rect.left) / rect.width - 0.5) * 0.9;
      targetMy = ((e.clientY - rect.top) / rect.height - 0.5) * 0.7;
    };
    const handleLeave = () => {
      targetMx = 0;
      targetMy = 0;
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('mouseleave', handleLeave);

    const rotate = (p: Point3D, ax: number, ay: number, az = 0): Point3D => {
      // X axis
      const y1 = p.y * Math.cos(ax) - p.z * Math.sin(ax);
      const z1 = p.y * Math.sin(ax) + p.z * Math.cos(ax);
      // Y axis
      const x2 = p.x * Math.cos(ay) + z1 * Math.sin(ay);
      const z2 = -p.x * Math.sin(ay) + z1 * Math.cos(ay);
      // Z axis
      if (az === 0) return { x: x2, y: y1, z: z2 };
      return {
        x: x2 * Math.cos(az) - y1 * Math.sin(az),
        y: x2 * Math.sin(az) + y1 * Math.cos(az),
        z: z2,
      };
    };

    const project = (p: Point3D) => {
      const fov = 560;
      const scale = fov / (fov + p.z);
      return { x: cx + p.x * scale, y: cy + p.y * scale, scale, z: p.z };
    };

    const draw = () => {
      time += 0.008;
      mx += (targetMx - mx) * 0.05;
      my += (targetMy - my) * 0.05;
      rotY += 0.0045;
      const curX = rotX + my;
      const curY = rotY + mx;

      ctx.clearRect(0, 0, size, size);

      // Soft luminous ice-blue radial core halo
      const coreGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 175);
      coreGlow.addColorStop(0, 'rgba(186, 230, 253, 0.28)');
      coreGlow.addColorStop(0.28, 'rgba(56, 189, 248, 0.12)');
      coreGlow.addColorStop(0.62, 'rgba(14, 116, 144, 0.04)');
      coreGlow.addColorStop(1, 'rgba(3, 5, 8, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, 175, 0, Math.PI * 2);
      ctx.fill();

      // Delicate orbital rings + traveling light bead
      rings.forEach((ring, ri) => {
        const segments = 96;
        ctx.beginPath();
        for (let i = 0; i <= segments; i++) {
          const a = (i / segments) * Math.PI * 2;
          const raw = { x: Math.cos(a) * ring.radius, y: Math.sin(a) * ring.radius, z: 0 };
          const r1 = rotate(raw, ring.tiltX + my * 0.35, mx * 0.35, ring.tiltZ + time * 0.08 * (ri % 2 === 0 ? 1 : -1));
          const pr = project(r1);
          if (i === 0) ctx.moveTo(pr.x, pr.y);
          else ctx.lineTo(pr.x, pr.y);
        }
        ctx.strokeStyle = `rgba(125, 211, 252, ${ring.alpha})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();

        // Orbiting glint dot
        const beadA = time * ring.speed * 3.5 + ri * 2.1;
        const beadRaw = { x: Math.cos(beadA) * ring.radius, y: Math.sin(beadA) * ring.radius, z: 0 };
        const beadRot = rotate(beadRaw, ring.tiltX + my * 0.35, mx * 0.35, ring.tiltZ + time * 0.08 * (ri % 2 === 0 ? 1 : -1));
        const bp = project(beadRot);
        const beadGlow = ctx.createRadialGradient(bp.x, bp.y, 0, bp.x, bp.y, 7);
        beadGlow.addColorStop(0, 'rgba(224, 242, 254, 0.95)');
        beadGlow.addColorStop(1, 'rgba(125, 211, 252, 0)');
        ctx.fillStyle = beadGlow;
        ctx.beginPath();
        ctx.arc(bp.x, bp.y, 7, 0, Math.PI * 2);
        ctx.fill();
      });

      // Outer Fibonacci particle sphere + delicate nearest-neighbor constellation lines
      const projectedShell = shellPoints.map((pt) => {
        const rp = rotate(pt, curX * 0.65, curY * 0.75);
        return project(rp);
      });

      for (let i = 0; i < projectedShell.length; i++) {
        const a = projectedShell[i];
        if (a.z > 90) continue; // Fade back hemisphere softly
        for (let j = i + 1; j < projectedShell.length; j++) {
          const b = projectedShell[j];
          if (b.z > 90) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 44) {
            const alpha = (1 - dist / 44) * 0.14;
            ctx.strokeStyle = `rgba(186, 230, 253, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      projectedShell.forEach((pt) => {
        const depth = Math.max(0.15, Math.min(1, (190 - pt.z) / 360));
        ctx.fillStyle = `rgba(224, 242, 254, ${depth * 0.72})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.3 * pt.scale, 0, Math.PI * 2);
        ctx.fill();
      });

      // Outer wireframe cube
      const drawCube = (
        cube: { verts: Point3D[]; edges: Array<[number, number]> },
        ax: number,
        ay: number,
        az: number,
        stroke: string,
        width: number
      ) => {
        const pts = cube.verts.map((v) => project(rotate(v, ax, ay, az)));
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        cube.edges.forEach(([i, j]) => {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        });
        pts.forEach((p) => {
          ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8 * p.scale, 0, Math.PI * 2);
          ctx.fill();
        });
      };

      drawCube(outerCube, curX, curY, time * 0.15, 'rgba(186, 230, 253, 0.52)', 1.15);
      drawCube(innerCube, -curX * 1.15, -curY * 1.25, -time * 0.25, 'rgba(125, 211, 252, 0.78)', 1.05);

      // Luminous center point
      const spark = ctx.createRadialGradient(cx, cy, 0, cx, cy, 26);
      spark.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
      spark.addColorStop(0.28, 'rgba(125, 211, 252, 0.55)');
      spark.addColorStop(1, 'rgba(125, 211, 252, 0)');
      ctx.fillStyle = spark;
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.fill();

      frameId = window.requestAnimationFrame(draw);
    };

    frameId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frameId);
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div className="relative w-full max-w-[460px] lg:max-w-[500px] aspect-square flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-crosshair"
        aria-label="Interactive 3D geometric sphere sculpture"
      />
    </div>
  );
};

export default HeroInteractive;
