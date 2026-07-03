"use client";

import { useEffect, useRef } from "react";

type Particle = {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  color: string;
};

const colors = ["#38e8ff", "#a879ff", "#ffbf47", "#74f7c6"];

export function SatelliteCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let centerX = 0;
    let centerY = 0;

    const particles: Particle[] = Array.from({ length: 82 }, (_, index) => ({
      angle: (Math.PI * 2 * index) / 82,
      radius: 86 + Math.random() * 190,
      speed: 0.0018 + Math.random() * 0.0032,
      size: 1 + Math.random() * 2.4,
      color: colors[index % colors.length]
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      centerX = width / 2;
      centerY = height / 2;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawEarth = (time: number) => {
      const earthRadius = Math.min(width, height) * 0.2;
      const glow = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, earthRadius * 2.5);
      glow.addColorStop(0, "rgba(56,232,255,0.28)");
      glow.addColorStop(0.42, "rgba(15,65,122,0.18)");
      glow.addColorStop(1, "rgba(3,7,17,0)");

      context.fillStyle = glow;
      context.beginPath();
      context.arc(centerX, centerY, earthRadius * 2.5, 0, Math.PI * 2);
      context.fill();

      const planet = context.createRadialGradient(
        centerX - earthRadius * 0.35,
        centerY - earthRadius * 0.35,
        earthRadius * 0.1,
        centerX,
        centerY,
        earthRadius
      );
      planet.addColorStop(0, "rgba(116,247,198,0.95)");
      planet.addColorStop(0.34, "rgba(56,232,255,0.75)");
      planet.addColorStop(0.74, "rgba(15,38,83,0.9)");
      planet.addColorStop(1, "rgba(4,11,27,0.98)");

      context.fillStyle = planet;
      context.beginPath();
      context.arc(centerX, centerY, earthRadius, 0, Math.PI * 2);
      context.fill();

      context.strokeStyle = "rgba(255,255,255,0.09)";
      context.lineWidth = 1;
      for (let index = -2; index <= 2; index += 1) {
        context.beginPath();
        context.ellipse(centerX, centerY + index * 18, earthRadius * 0.95, earthRadius * 0.22, time * 0.00012, 0, Math.PI * 2);
        context.stroke();
      }
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      drawEarth(time);

      particles.forEach((particle, index) => {
        particle.angle += particle.speed;
        const wobble = Math.sin(time * 0.001 + index) * 18;
        const x = centerX + Math.cos(particle.angle) * (particle.radius + wobble);
        const y = centerY + Math.sin(particle.angle * 0.72) * (particle.radius * 0.36 + wobble * 0.2);
        const previousX = centerX + Math.cos(particle.angle - 0.05) * particle.radius;
        const previousY = centerY + Math.sin((particle.angle - 0.05) * 0.72) * (particle.radius * 0.36);

        context.strokeStyle = particle.color;
        context.globalAlpha = 0.35;
        context.beginPath();
        context.moveTo(previousX, previousY);
        context.lineTo(x, y);
        context.stroke();

        context.globalAlpha = 0.85;
        context.fillStyle = particle.color;
        context.beginPath();
        context.arc(x, y, particle.size, 0, Math.PI * 2);
        context.fill();
        context.globalAlpha = 1;
      });

      animationFrame = window.requestAnimationFrame(draw);
    };

    resize();
    animationFrame = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Animated satellite data flow around Earth"
      className="absolute inset-0 h-full w-full"
    />
  );
}
