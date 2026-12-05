import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  alpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  speedY: number;
  speedX: number;
}

interface Meteor {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  alpha: number;
  active: boolean;
}

export const StarryBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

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
      initStars();
    };

    window.addEventListener('resize', handleResize);

    // Star collection
    let stars: Star[] = [];
    const starCount = Math.floor(Math.min(width, 1920) / 7.5); // ~150-220 stars

    const initStars = () => {
      stars = [];
      for (let i = 0; i < starCount; i++) {
        const radius = Math.random() < 0.85 ? Math.random() * 1.2 + 0.4 : Math.random() * 1.8 + 1.0;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius,
          baseAlpha: Math.random() * 0.7 + 0.25,
          alpha: Math.random() * 0.7 + 0.25,
          twinkleSpeed: Math.random() * 0.03 + 0.01,
          twinklePhase: Math.random() * Math.PI * 2,
          speedY: (Math.random() - 0.5) * 0.15,
          speedX: (Math.random() - 0.5) * 0.1,
        });
      }
    };

    initStars();

    // Occasional shooting star (meteor)
    let meteors: Meteor[] = [];
    const spawnMeteor = () => {
      meteors.push({
        x: Math.random() * width * 0.8 + width * 0.1,
        y: Math.random() * (height * 0.4),
        length: Math.random() * 70 + 60,
        speed: Math.random() * 7 + 9,
        angle: (Math.PI / 4) + (Math.random() - 0.5) * 0.2, // ~45 deg
        alpha: 1,
        active: true,
      });
    };

    let meteorTimer = setInterval(() => {
      if (Math.random() < 0.6 && meteors.length < 2) {
        spawnMeteor();
      }
    }, 4500);

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let currentParallaxX = 0;
    let currentParallaxY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      targetParallaxX = (mouseX / width - 0.5) * 16;
      targetParallaxY = (mouseY / height - 0.5) * 16;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth parallax
      currentParallaxX += (targetParallaxX - currentParallaxX) * 0.05;
      currentParallaxY += (targetParallaxY - currentParallaxY) * 0.05;

      // Draw subtle ambient glow nebulae
      if (theme === 'dark') {
        const topGlow = ctx.createRadialGradient(
          width * 0.2 + currentParallaxX,
          height * 0.15 + currentParallaxY,
          20,
          width * 0.2,
          height * 0.15,
          width * 0.5
        );
        topGlow.addColorStop(0, 'rgba(29, 78, 216, 0.08)');
        topGlow.addColorStop(0.5, 'rgba(14, 165, 233, 0.03)');
        topGlow.addColorStop(1, 'rgba(5, 5, 16, 0)');
        ctx.fillStyle = topGlow;
        ctx.fillRect(0, 0, width, height);

        const rightGlow = ctx.createRadialGradient(
          width * 0.85 - currentParallaxX,
          height * 0.45 - currentParallaxY,
          30,
          width * 0.85,
          height * 0.45,
          width * 0.45
        );
        rightGlow.addColorStop(0, 'rgba(79, 70, 229, 0.07)');
        rightGlow.addColorStop(1, 'rgba(5, 5, 16, 0)');
        ctx.fillStyle = rightGlow;
        ctx.fillRect(0, 0, width, height);
      } else {
        // Light Mode: High-contrast 3D Perspective Grid Floor matching user reference image
        const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
        bgGrad.addColorStop(0, '#f8fafc');
        bgGrad.addColorStop(0.4, '#f1f5f9');
        bgGrad.addColorStop(1, '#e2e8f0');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Perspective grid plane (like in image_d0572bcc.png)
        const horizonY = height * 0.28 + currentParallaxY * 0.6;
        const vpX = width / 2 + currentParallaxX * 1.5;

        ctx.save();
        // Perspective lines radiating downwards from horizon
        const linesCount = 24;
        const spread = width * 1.6;
        ctx.lineWidth = 1;

        for (let i = -linesCount; i <= linesCount; i++) {
          const bottomX = vpX + (i * (spread / linesCount));
          const lineGrad = ctx.createLinearGradient(vpX, horizonY, bottomX, height);
          lineGrad.addColorStop(0, 'rgba(59, 130, 246, 0.0)');
          lineGrad.addColorStop(0.25, 'rgba(59, 130, 246, 0.12)');
          lineGrad.addColorStop(1, 'rgba(100, 116, 139, 0.35)');

          ctx.beginPath();
          ctx.strokeStyle = lineGrad;
          ctx.moveTo(vpX, horizonY);
          ctx.lineTo(bottomX, height);
          ctx.stroke();
        }

        // Horizontal receding grid lines with perspective spacing (closer near horizon, wider at bottom)
        const horizontalSteps = 16;
        for (let j = 1; j <= horizontalSteps; j++) {
          const factor = Math.pow(j / horizontalSteps, 2.3);
          const currentY = horizonY + (height - horizonY) * factor;

          const hGrad = ctx.createLinearGradient(0, currentY, width, currentY);
          hGrad.addColorStop(0, 'rgba(148, 163, 184, 0.08)');
          hGrad.addColorStop(0.2, `rgba(59, 130, 246, ${0.08 + factor * 0.24})`);
          hGrad.addColorStop(0.8, `rgba(59, 130, 246, ${0.08 + factor * 0.24})`);
          hGrad.addColorStop(1, 'rgba(148, 163, 184, 0.08)');

          ctx.beginPath();
          ctx.strokeStyle = hGrad;
          ctx.moveTo(0, currentY);
          ctx.lineTo(width, currentY);
          ctx.stroke();
        }

        // Ambient top soft glow
        const centerGlow = ctx.createRadialGradient(
          width / 2 + currentParallaxX,
          height * 0.15,
          10,
          width / 2,
          height * 0.15,
          width * 0.6
        );
        centerGlow.addColorStop(0, 'rgba(59, 130, 246, 0.08)');
        centerGlow.addColorStop(1, 'rgba(248, 250, 252, 0)');
        ctx.fillStyle = centerGlow;
        ctx.fillRect(0, 0, width, height);

        ctx.restore();
      }

      // Draw Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        s.twinklePhase += s.twinkleSpeed;
        const currentAlpha = Math.max(0.1, s.baseAlpha + Math.sin(s.twinklePhase) * 0.35);

        // Slow drift
        s.y += s.speedY;
        s.x += s.speedX;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;

        const renderX = s.x + currentParallaxX * (s.radius / 2);
        const renderY = s.y + currentParallaxY * (s.radius / 2);

        ctx.beginPath();
        ctx.arc(renderX, renderY, s.radius, 0, Math.PI * 2);

        if (theme === 'dark') {
          // White/Cyan celestial stars
          if (s.radius > 1.4) {
            ctx.fillStyle = `rgba(165, 243, 252, ${currentAlpha})`;
            ctx.shadowBlur = 4;
            ctx.shadowColor = 'rgba(56, 189, 248, 0.8)';
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha})`;
            ctx.shadowBlur = 0;
          }
        } else {
          // Subtle faint dots in light mode
          ctx.fillStyle = `rgba(71, 85, 105, ${currentAlpha * 0.25})`;
          ctx.shadowBlur = 0;
        }

        ctx.fill();
      }

      // Draw Meteors (Shooting Stars) in dark mode
      if (theme === 'dark') {
        for (let j = meteors.length - 1; j >= 0; j--) {
          const m = meteors[j];
          if (!m.active) {
            meteors.splice(j, 1);
            continue;
          }

          const tailX = m.x - Math.cos(m.angle) * m.length;
          const tailY = m.y - Math.sin(m.angle) * m.length;

          const meteorGrad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
          meteorGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
          meteorGrad.addColorStop(0.7, `rgba(56, 189, 248, ${m.alpha * 0.4})`);
          meteorGrad.addColorStop(1, `rgba(255, 255, 255, ${m.alpha * 0.95})`);

          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = meteorGrad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = 'round';
          ctx.stroke();

          // Move
          m.x += Math.cos(m.angle) * m.speed;
          m.y += Math.sin(m.angle) * m.speed;
          m.alpha -= 0.016;

          if (m.alpha <= 0 || m.x > width + 100 || m.y > height + 100) {
            m.active = false;
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(meteorTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        background: theme === 'dark' ? '#050510' : '#fafafa',
        transition: 'background-color 0.4s ease',
      }}
      aria-hidden="true"
    />
  );
};
