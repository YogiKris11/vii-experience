"use client";

import React, { useEffect, useRef } from 'react';
import { useWitness } from '@/hooks/useWitness';

const CHAMBER_WORDS: Record<number, string[]> = {
  0: ["VII", "DESCEND", "ENTER", "SYSTEM", "THRESHOLD", "AWAKEN", "FREQUENCY"],
  1: ["SELF", "MIRROR", "EGO", "REFLECT", "PORTRAIT", "OBSERVE", "GAZE", "IDENTITY", "SEEN"],
  2: ["MORE", "ACQUIRE", "WEALTH", "WANT", "COLLECT", "HOARD", "GAIN", "EXCESS", "CONSUME"],
  3: ["DESIRE", "FEEL", "TOUCH", "SENSE", "PLEASURE", "HUNGER", "YEARN", "INTIMATE", "WANT"],
  4: ["COMPARE", "BETTER", "WORSE", "JUDGE", "ENVY", "INFERIOR", "ASPIRE", "MEASURE", "ABOVE"],
  5: ["NOISE", "SCROLL", "FEED", "SATURATE", "OVERFLOW", "FLOOD", "SIGNAL", "MORE", "CONSUME"],
  6: ["ANGER", "BREAK", "REACT", "DESTROY", "SHATTER", "RAGE", "FRACTURE", "FORCE", "WRATH"],
  7: ["ESCAPE", "AVOID", "WAIT", "DELAY", "HIDE", "DRIFT", "SLUMBER", "RESIST", "FLEE", "SLOW"],
  8: ["END", "SILENCE", "VOID", "TRUTH", "WITNESS", "COMPLETE", "MIRROR", "SEEN", "OVER"],
};

interface Particle {
  x: number;
  y: number;
  vy: number;
  opacity: number;
  fontSize: number;
  char: string;
  isGold: boolean;
}

export const BackgroundMatrix: React.FC = () => {
  const { activeChamber } = useWitness();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const particlesRef = useRef<Particle[]>([]);
  const chamberRef = useRef(activeChamber);

  useEffect(() => {
    chamberRef.current = activeChamber;
    const words = CHAMBER_WORDS[activeChamber] || CHAMBER_WORDS[0];
    particlesRef.current.forEach((p, i) => {
      if (i % 2 === 0) {
        p.char = words[Math.floor(Math.random() * words.length)];
      }
    });
  }, [activeChamber]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMouse);

    // More particles, more visible
    const COUNT = 65;
    const initWords = CHAMBER_WORDS[chamberRef.current] || CHAMBER_WORDS[0];
    particlesRef.current = Array.from({ length: COUNT }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vy: 0.2 + Math.random() * 0.35,
      // Much more visible opacity range
      opacity: 0.08 + Math.random() * 0.13,
      fontSize: 10 + Math.floor(Math.random() * 10),
      char: initWords[Math.floor(Math.random() * initWords.length)],
      isGold: Math.random() < 0.28,
    }));

    let animId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const words = CHAMBER_WORDS[chamberRef.current] || CHAMBER_WORDS[0];

      particlesRef.current.forEach(p => {
        p.y += p.vy;
        if (p.y > canvas.height + 24) {
          p.y = -24;
          p.x = Math.random() * canvas.width;
          p.char = words[Math.floor(Math.random() * words.length)];
          p.isGold = Math.random() < 0.28;
        }

        // Mouse repulsion
        const dx = p.x - mouseRef.current.x;
        const dy = p.y - mouseRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        let fx = 0, fy = 0;
        const R = 120;
        if (dist > 0 && dist < R) {
          const str = (R - dist) / R;
          fx = (dx / dist) * str * 10;
          fy = (dy / dist) * str * 10;
        }

        const color = p.isGold
          ? `rgba(212,175,55,${p.opacity})`
          : `rgba(200,200,200,${p.opacity})`;

        ctx.save();
        ctx.fillStyle = color;
        ctx.font = `300 ${p.fontSize}px 'Courier New', monospace`;
        ctx.letterSpacing = '0.12em';
        ctx.fillText(p.char, p.x + fx, p.y + fy);
        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1, opacity: 1 }}
    />
  );
};

export default BackgroundMatrix;
