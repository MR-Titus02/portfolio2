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
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.targetX = (e.clientX / width - 0.5) * 2;
      mouse.targetY = (e.clientY / height - 0.5) * 2;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Create 3D nodes distributed in a sphere/cloud
    const nodeCount = width < 768 ? 42 : 78;
    const nodes = Array.from({ length: nodeCount }, () => {
      const radius = 260 + Math.random() * 420;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      return {
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        size: 1.2 + Math.random() * 1.8,
        color: Math.random() > 0.45 ? "16, 185, 129" : "34, 211, 238", // emerald / cyan
      };
    });

    let angleY = 0;
    let angleX = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse easing
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      angleY += 0.0014 + mouse.x * 0.0012;
      angleX += 0.0005 + mouse.y * 0.0008;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const fov = 720;
      const centerX = width / 2 + mouse.x * 32;
      const centerY = height / 2 + mouse.y * 24;

      const projected = nodes.map((node) => {
        // Rotate around Y
        const x1 = node.x * cosY - node.z * sinY;
        const z1 = node.z * cosY + node.x * sinY;
        // Rotate around X
        const y2 = node.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + node.y * sinX;

        const scale = fov / (fov + z2 + 460);
        return {
          x: centerX + x1 * scale,
          y: centerY + y2 * scale,
          z: z2,
          scale,
          size: node.size * scale,
          color: node.color,
        };
      });

      // Draw connecting mesh edges
      const maxDist = width < 768 ? 115 : 145;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.scale <= 0) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          if (b.scale <= 0) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22 * Math.min(a.scale, b.scale);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        if (p.scale <= 0) continue;
        const alpha = Math.min(0.85, Math.max(0.15, p.scale * 0.75));
        ctx.beginPath();
        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
        ctx.arc(p.x, p.y, Math.max(0.8, p.size), 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle technical grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-[0.18]" />

      {/* Drifting aurora orbs */}
      <div className="animate-aurora-slow absolute -top-48 left-1/4 h-[34rem] w-[34rem] rounded-full bg-cyan-500/[0.08] blur-[130px]" />
      <div className="animate-aurora-reverse absolute top-[35%] -right-32 h-[30rem] w-[30rem] rounded-full bg-emerald-500/[0.07] blur-[130px]" />
      <div className="animate-aurora-slow absolute -bottom-40 left-[12%] h-[28rem] w-[28rem] rounded-full bg-indigo-500/[0.07] blur-[130px]" />

      {/* Interactive 3D perspective network canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-80"
      />
    </div>
  );
}
