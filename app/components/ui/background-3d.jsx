"use client";

import { useEffect, useRef } from "react";

export default function Background3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const mouse = {
      x: width / 2,
      y: height / 2,
      normX: 0,
      normY: 0,
      targetNormX: 0,
      targetNormY: 0,
      active: false,
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.targetNormX = (e.clientX / width - 0.5) * 2;
      mouse.targetNormY = (e.clientY / height - 0.5) * 2;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);

    // 1. 3D Outer Particle Network
    const nodeCount = width < 768 ? 55 : 95;
    const nodes = Array.from({ length: nodeCount }, () => {
      const radius = 220 + Math.random() * 440;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const palette = [
        "16, 185, 129", // emerald
        "34, 211, 238", // cyan
        "129, 140, 248", // indigo
      ];
      return {
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        size: 1.6 + Math.random() * 2.2,
        color: palette[Math.floor(Math.random() * palette.length)],
        pulseOffset: Math.random() * Math.PI * 2,
      };
    });

    // 2. 3D Rotating Wireframe Icosahedron (centered subtly behind hero/viewport)
    const t = (1 + Math.sqrt(5)) / 2;
    const icoScale = width < 768 ? 130 : 200;
    const rawVerts = [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
    ];
    const icoVerts = rawVerts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return {
        x: (x / len) * icoScale,
        y: (y / len) * icoScale,
        z: (z / len) * icoScale,
      };
    });
    const icoEdges = [];
    for (let i = 0; i < icoVerts.length; i++) {
      for (let j = i + 1; j < icoVerts.length; j++) {
        const d = Math.hypot(
          icoVerts[i].x - icoVerts[j].x,
          icoVerts[i].y - icoVerts[j].y,
          icoVerts[i].z - icoVerts[j].z
        );
        if (d < icoScale * 1.15) {
          icoEdges.push([i, j]);
        }
      }
    }

    let angleY = 0;
    let angleX = 0;
    let time = 0;

    const project = (x, y, z, cosY, sinY, cosX, sinX, cx, cy, fov) => {
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;
      const scale = fov / (fov + z2 + 480);
      return { x: cx + x1 * scale, y: cy + y2 * scale, z: z2, scale };
    };

    const render = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      mouse.normX += (mouse.targetNormX - mouse.normX) * 0.04;
      mouse.normY += (mouse.targetNormY - mouse.normY) * 0.04;

      angleY += 0.0022 + mouse.normX * 0.0018;
      angleX += 0.0009 + mouse.normY * 0.0012;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const fov = 760;
      const centerX = width * 0.52 + mouse.normX * 40;
      const centerY = height * 0.46 + mouse.normY * 30;

      // Draw 3D Wireframe Icosahedron
      const projIco = icoVerts.map((v) =>
        project(v.x, v.y, v.z, cosY, sinY, cosX, sinX, centerX, centerY, fov)
      );
      ctx.lineWidth = 1.1;
      for (const [i, j] of icoEdges) {
        const a = projIco[i];
        const b = projIco[j];
        const depthAlpha = Math.max(0.08, Math.min(0.32, ((a.scale + b.scale) / 2) * 0.32));
        ctx.beginPath();
        ctx.strokeStyle = `rgba(34, 211, 238, ${depthAlpha.toFixed(3)})`;
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      for (const v of projIco) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(52, 211, 153, ${Math.min(0.8, v.scale * 0.7).toFixed(3)})`;
        ctx.arc(v.x, v.y, Math.max(1.5, 2.8 * v.scale), 0, Math.PI * 2);
        ctx.fill();
      }

      // Project 3D Network Nodes
      const projected = nodes.map((node) => {
        const p = project(
          node.x,
          node.y,
          node.z,
          cosY,
          sinY,
          cosX,
          sinX,
          centerX,
          centerY,
          fov
        );
        return {
          ...p,
          size: node.size * p.scale,
          color: node.color,
          pulse: 0.75 + 0.25 * Math.sin(time * 2 + node.pulseOffset),
        };
      });

      // Draw Network Edges
      const maxDist = width < 768 ? 130 : 165;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.scale <= 0) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          if (b.scale <= 0) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.36 * Math.min(a.scale, b.scale);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Interactive glowing lines from mouse cursor to nearby 3D nodes
        if (mouse.active) {
          const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (md < 180) {
            const mAlpha = (1 - md / 180) * 0.55;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(16, 185, 129, ${mAlpha.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Draw Glowing Nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        if (p.scale <= 0) continue;
        const alpha = Math.min(0.95, Math.max(0.25, p.scale * 0.95)) * p.pulse;
        const r = Math.max(1.2, p.size);

        // Soft outer glow
        ctx.beginPath();
        ctx.fillStyle = `rgba(${p.color}, ${(alpha * 0.25).toFixed(3)})`;
        ctx.arc(p.x, p.y, r * 2.8, 0, Math.PI * 2);
        ctx.fill();

        // Bright core
        ctx.beginPath();
        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle technical grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-[0.22]" />

      {/* Drifting aurora orbs */}
      <div className="animate-aurora-slow absolute -top-40 left-[18%] h-[36rem] w-[36rem] rounded-full bg-cyan-500/[0.11] blur-[130px]" />
      <div className="animate-aurora-reverse absolute top-[32%] -right-28 h-[32rem] w-[32rem] rounded-full bg-emerald-500/[0.10] blur-[130px]" />
      <div className="animate-aurora-slow absolute -bottom-36 left-[10%] h-[30rem] w-[30rem] rounded-full bg-indigo-500/[0.10] blur-[130px]" />

      {/* Interactive 3D perspective wireframe & network canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
