"use client";

import React, { useEffect, useRef, useState } from 'react';
import { useWitness } from '@/hooks/useWitness';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { sound } from '@/lib/sound';
import { motion, AnimatePresence } from 'framer-motion';
import { ReflectionCard } from '@/components/ui/ReflectionCard';

const STATEMENTS = [
  "You have always known who you are.",
  "You have learned which version of yourself to show.",
  "You know your best angle. Your best story. Your best silence.",
  "But the mirror only returns what you present to it.",
];

export const Chamber1Identity: React.FC = () => {
  const { incrementFrequency, frequencies } = useWitness();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progress = useScrollProgress(containerRef as React.RefObject<HTMLElement>);
  const [flashTriggered, setFlashTriggered] = useState(false);

  const pct = Math.floor(progress * 100);
  const isCollapsed = progress >= 0.95;

  // Sync frequency with scroll
  useEffect(() => {
    const target = Math.floor(progress * 100);
    const current = frequencies[1] || 1;
    if (target > current) incrementFrequency(1, target - current);
  }, [progress]);

  // Play sound milestone & trigger cinematic surprise flash
  useEffect(() => {
    if (pct >= 52 && pct <= 55 && !flashTriggered) {
      setFlashTriggered(true);
      sound.playGlassResonance(440);
      sound.playTick(1200, 0.08);
    }
    if (pct === 90) {
      sound.playGlassResonance(660);
    }
    // reset flash if they scroll back up below 40%
    if (pct < 40 && flashTriggered) {
      setFlashTriggered(false);
    }
  }, [pct, flashTriggered]);

  // Draw mandala based on scroll progress
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    const W = parent?.clientWidth || 420;
    const H = parent?.clientHeight || 420;
    canvas.width = W;
    canvas.height = H;

    const cx = W / 2;
    const cy = H / 2;
    const maxR = Math.min(cx, cy) * 0.82;
    const TOTAL = 200;
    const toDraw = Math.floor(progress * TOTAL);

    ctx.clearRect(0, 0, W, H);

    // Sudden Surprise Draw: Red scanning lines when flash is triggered
    const showSurpriseScan = pct >= 52 && pct <= 62;

    for (let i = 0; i < toDraw; i++) {
      const t = i / TOTAL;
      const angle = t * Math.PI * 12; // spiral-like
      const r = maxR * (0.25 + 0.75 * Math.pow(t, 0.6));
      const gold = progress > 0.55;

      for (let sym = 0; sym < 4; sym++) {
        const a = angle + (sym * Math.PI) / 2;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = showSurpriseScan
          ? `rgba(255, 0, 0, ${0.15 + t * 0.45})`
          : gold
          ? `rgba(212,175,55,${0.08 + t * 0.4})`
          : `rgba(229,229,229,${0.05 + t * 0.25})`;
        ctx.lineWidth = showSurpriseScan ? 1.0 : 0.6;
        ctx.shadowBlur = (gold || showSurpriseScan) && t > 0.7 ? 8 : 0;
        ctx.shadowColor = showSurpriseScan ? '#ff0000' : '#d4af37';
        ctx.stroke();
      }
    }

    if (showSurpriseScan) {
      // Draw technical scanning reticle
      ctx.strokeStyle = 'rgba(255, 0, 0, 0.4)';
      ctx.lineWidth = 0.8;
      ctx.strokeRect(cx - 60, cy - 60, 120, 120);

      ctx.font = "300 9px 'Courier New', monospace";
      ctx.fillStyle = 'rgba(255, 0, 0, 0.7)';
      ctx.fillText("[ BIOMETRIC DISCREPANCY ]", cx - 55, cy + 90);
      ctx.fillText("FACIAL THREADS RE-ALIGNING...", cx - 60, cy + 105);
    }
  }, [progress, pct]);

  return (
    <section
      ref={containerRef}
      id="chamber-1"
      className="relative min-h-[500vh] border-b border-presence/5"
    >
      {/* Top Cinematic Letterbox Bar */}
      <div
        className="fixed top-0 left-0 w-full bg-[#000000] z-50 transition-all duration-[1.4s] ease-in-out pointer-events-none"
        style={{ height: isCollapsed ? '6vh' : '0vh' }}
      />
      {/* Bottom Cinematic Letterbox Bar */}
      <div
        className="fixed bottom-0 left-0 w-full bg-[#000000] z-50 transition-all duration-[1.4s] ease-in-out pointer-events-none"
        style={{ height: isCollapsed ? '6vh' : '0vh' }}
      />

      {/* Dynamic light flash overlay */}
      {pct >= 52 && pct <= 56 && (
        <div className="absolute inset-0 z-50 pointer-events-none animate-lightning-flash" />
      )}

      {/* Sticky viewport */}
      <div
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-20 px-8 md:px-20 transition-colors duration-[3s]"
        style={{ backgroundColor: isCollapsed ? '#000000' : '#000' }}
      >
        {/* Volumetric Golden Ambient Aura */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#d4af37]/[0.025] blur-[100px] pointer-events-none transition-opacity duration-[1.8s] ease-in-out animate-pulse"
          style={{ opacity: isCollapsed ? 1 : 0 }}
        />

        {/* Everything behind the reflection fades away completely to reveal only the understanding text */}
        <div
          className="flex-1 flex flex-col justify-between w-full h-full"
          style={{
            opacity: isCollapsed ? 0 : 1,
            filter: isCollapsed ? 'blur(16px)' : 'blur(0px)',
            transition: 'opacity 1.4s ease-in-out, filter 1.4s ease-in-out',
            pointerEvents: isCollapsed ? 'none' : 'auto'
          }}
        >
          {/* Scroll progress line */}
          <div
            className="absolute top-0 left-0 h-[1px] bg-desire/50 transition-all duration-150 z-20"
            style={{ width: `${pct}%` }}
          />

          {/* Header */}
          <div className="flex justify-between items-start z-10">
            <div>
              <span className="font-whisper text-[9px] tracking-[0.35em] opacity-35 uppercase">Chamber I</span>
              <h2 className="font-oracle italic text-5xl md:text-7xl text-presence/90 mt-1 leading-none">Identity</h2>
            </div>
            <div className="text-right">
              <span className="font-whisper text-[8px] tracking-[0.2em] opacity-30 uppercase">Portrait</span>
              <p className={`font-architect text-xs mt-1 transition-colors duration-700 ${pct > 50 ? 'text-desire' : 'text-presence/60'}`}>
                {pct}%
              </p>
            </div>
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center flex-1 mt-6 z-10">
            {/* Statements revealing with scroll - increased font size & luxury spacing */}
            <div className="flex flex-col gap-8 max-w-lg">
              {STATEMENTS.map((s, idx) => {
                const start = idx * 0.22;
                const p = Math.max(0, Math.min(1, (progress - start) / 0.22));
                return (
                  <div
                    key={idx}
                    style={{ opacity: p, transform: `translateY(${(1 - p) * 18}px)`, transition: 'none' }}
                  >
                    <p className="font-oracle italic text-2xl md:text-3xl leading-relaxed text-presence/90 tracking-wide">
                      {s}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Mandala canvas */}
            <div className={`relative w-full aspect-square max-w-[420px] mx-auto border rounded-sm glass-container overflow-hidden transition-all duration-300 ${pct >= 52 && pct <= 62 ? 'border-red-500/40 animate-border-red-glitch' : 'border-presence/8'}`}>
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
              <div className="absolute bottom-3 left-3 z-10 pointer-events-none">
                <span className={`font-whisper text-[7px] tracking-[0.25em] uppercase transition-colors ${pct >= 52 && pct <= 62 ? 'text-red-500 font-bold' : 'opacity-20 text-presence'}`}>
                  {pct >= 52 && pct <= 62 ? 'BIOMETRIC MISMATCH' : `Drawing — {pct}%`}
                </span>
              </div>
            </div>
          </div>

          {/* Footer hint */}
          <div className="w-full text-center z-10">
            <p className="font-whisper text-[8px] tracking-[0.35em] opacity-20 uppercase">
              ↓ Scroll slowly — watch your portrait emerge
            </p>
          </div>
        </div>

        {/* Reflection card — appears on completion, remains fully visible */}
        <ReflectionCard
          visible={isCollapsed}
          label="I — Identity"
          insight="An identity observed too long becomes a performance with no audience."
          tag="Pride"
        />
      </div>
    </section>
  );
};

export default Chamber1Identity;
