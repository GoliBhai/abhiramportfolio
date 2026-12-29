"use client";

import { useEffect, useRef } from "react";

interface NeuralNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
}

export default function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId = 0;
    let nodes: NeuralNode[] = [];
    let time = 0;
    let previousTime = 0;

    const mouse = {
      x: -1000,
      y: -1000,
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nodeCount = Math.min(
        130,
        Math.max(35, Math.floor((width * height) / 14000))
      );

      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        radius: Math.random() * 1.8 + 0.8,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const handleMouse = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    const resetMouse = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const animate = (timestamp: number) => {
      const dt = previousTime
        ? Math.min((timestamp - previousTime) / 16.67, 2)
        : 1;

      previousTime = timestamp;

      if (!reducedMotion.matches) {
        time += 0.012 * dt;
      }

      ctx.clearRect(0, 0, width, height);

      // Draw a subtle glowing atmosphere.
      const gradient = ctx.createRadialGradient(
        width * 0.75,
        height * 0.4,
        0,
        width * 0.75,
        height * 0.4,
        Math.max(width, height) * 0.8
      );

      gradient.addColorStop(0, "rgba(14, 116, 144, 0.13)");
      gradient.addColorStop(0.5, "rgba(37, 99, 235, 0.06)");
      gradient.addColorStop(1, "rgba(3, 7, 18, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Update node positions.
      nodes.forEach((node) => {
        if (!reducedMotion.matches) {
          node.x += node.vx * dt;
          node.y += node.vy * dt;
        }

        if (node.x < 0 || node.x > width) {
          node.vx *= -1;
          node.x = Math.max(0, Math.min(width, node.x));
        }

        if (node.y < 0 || node.y > height) {
          node.vy *= -1;
          node.y = Math.max(0, Math.min(height, node.y));
        }
      });

      const connectionDistance = width < 768 ? 110 : 165;

      // Neural network connections.
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];

          const distance = Math.hypot(
            a.x - b.x,
            a.y - b.y
          );

          if (distance < connectionDistance) {
            const opacity =
              (1 - distance / connectionDistance) * 0.48;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);

            ctx.strokeStyle = `rgba(56, 189, 248, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();

            // Moving data packets between neurons.
            if ((i + j) % 7 === 0) {
              const progress =
                (time * 0.65 + i * 0.17 + j * 0.13) % 1;

              const x = a.x + (b.x - a.x) * progress;
              const y = a.y + (b.y - a.y) * progress;

              ctx.beginPath();
              ctx.arc(x, y, 1.8, 0, Math.PI * 2);

              ctx.fillStyle = "#a5f3fc";
              ctx.shadowBlur = 12;
              ctx.shadowColor = "#22d3ee";
              ctx.fill();
              ctx.shadowBlur = 0;
            }
          }
        }
      }

      // Draw glowing neurons.
      nodes.forEach((node) => {
        const pulse =
          0.65 + Math.sin(time * 2 + node.phase) * 0.3;

        ctx.beginPath();
        ctx.arc(
          node.x,
          node.y,
          node.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = `rgba(103, 232, 249, ${pulse})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#22d3ee";
        ctx.fill();
        ctx.shadowBlur = 0;

        // Interactive mouse connections.
        const mouseDistance = Math.hypot(
          node.x - mouse.x,
          node.y - mouse.y
        );

        if (mouseDistance < 180) {
          const opacity =
            (1 - mouseDistance / 180) * 0.8;

          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouse.x, mouse.y);

          ctx.strokeStyle = `rgba(165, 243, 252, ${opacity})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      });

      if (!reducedMotion.matches) {
        animationId = requestAnimationFrame(animate);
      }
    };

    const restart = () => {
      cancelAnimationFrame(animationId);
      previousTime = 0;
      resize();
      animationId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", restart);
    window.addEventListener("pointermove", handleMouse);
    window.addEventListener("blur", resetMouse);
    document.addEventListener("pointerleave", resetMouse);
    reducedMotion.addEventListener("change", restart);

    restart();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", restart);
      window.removeEventListener("pointermove", handleMouse);
      window.removeEventListener("blur", resetMouse);
      document.removeEventListener("pointerleave", resetMouse);
      reducedMotion.removeEventListener("change", restart);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="neural-background"
      aria-hidden="true"
    />
  );
}