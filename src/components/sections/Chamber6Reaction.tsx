"use client";

import React, { useEffect, useRef, useState } from 'react';
import { useWitness } from '@/hooks/useWitness';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { sound } from '@/lib/sound';
import { motion, AnimatePresence } from 'framer-motion';
import { ReflectionCard } from '@/components/ui/ReflectionCard';

// Deterministic crack generation — same every render, no random
function generateCracks(count: number) {
  const cracks: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let i = 0; i < count; i++) {
    const seed = i * 1.6180339887; // golden ratio
    const cx = ((Math.sin(seed * 7.3) + 1) / 2) * 92 + 4; // 4-96%
    const cy = ((Math.cos(seed * 3.7) + 1) / 2) * 92 + 4;
    const branches = 5 + (i % 3);
    for (let b = 0; b < branches; b++) {
      const angle = (b / branches) * Math.PI * 2 + seed * 0.7;
      const len = 3.5 + ((Math.sin(seed * b + 1) + 1) / 2) * 4.5;
      cracks.push({
        x1: cx,
        y1: cy,
        x2: cx + Math.cos(angle) * len,
        y2: cy + Math.sin(angle) * len,
      });
    }
  }
  return cracks;
}

const ALL_CRACKS = generateCracks(48);

export const Chamber6Reaction: React.FC = () => {
  const { incrementFrequency, frequencies } = useWitness();
  const containerRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(containerRef as React.RefObject<HTMLElement>);
  const [shatteredSurprise, setShatteredSurprise] = useState(false);

  const pct = Math.floor(progress * 100);
  const isCollapsed = progress >= 0.95;
  const shatterProgress = Math.min(1, progress / 0.95);

  // How many cracks visible
  const visibleCrackCount = Math.floor(shatterProgress * ALL_CRACKS.length);
  const visibleCracks = ALL_CRACKS.slice(0, visibleCrackCount);

  // Tension scale (0-100)
  const tensionPct = Math.floor(shatterProgress * 100);

  // Center core scale expands with tension
  const coreScale = 1 + shatterProgress * 0.12;

  // Sync frequency
  useEffect(() => {
    const target = Math.floor(progress * 100);
    const current = frequencies[6] || 1;
    if (target > current) incrementFrequency(6, target - current);
  }, [progress]);

  // Sound milestones & sudden shock shatter
  useEffect(() => {
    if (pct >= 94 && !shatteredSurprise) {
      setShatteredSurprise(true);
      sound.playShatter();
    }
    if (pct < 85 && shatteredSurprise) {
      setShatteredSurprise(false);
    }
    if (pct === 20) sound.playTick(1600, 0.04);
    if (pct === 50) sound.playTick(1400, 0.05);
    if (pct === 80) sound.playTick(1200, 0.06);
  }, [pct, shatteredSurprise]);

  return (
    <section
      ref={containerRef}
      id="chamber-6"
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

      {/* Sudden lightning shatter flash */}
      {pct >= 93 && pct <= 96 && (
        <div className="absolute inset-0 z-50 pointer-events-none bg-white animate-lightning-flash" />
      )}

      {/* Screen shake alarm zone at climax */}
      {shatteredSurprise && !isCollapsed && (
        <div className="absolute inset-0 z-50 pointer-events-none bg-red-950/15 animate-screenshake border-2 border-red-600/30" />
      )}

      <div
        className={`sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-20 px-8 md:px-20 transition-all duration-[3s] cursor-crosshair ${shatteredSurprise ? 'animate-screenshake' : ''}`}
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
            className="absolute top-0 left-0 h-[1px] z-20 transition-all duration-150"
            style={{
              width: `${pct}%`,
              backgroundColor: pct > 60 ? 'rgba(139,0,0,0.7)' : 'rgba(212,175,55,0.5)',
            }}
          />

          {/* Glass cracks SVG (full bleed) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            {visibleCracks.map((c, idx) => (
              <line
                key={idx}
                x1={`${c.x1}%`} y1={`${c.y1}%`}
                x2={`${c.x2}%`} y2={`${c.y2}%`}
                stroke={isCollapsed ? 'rgba(255,0,0,0.45)' : `rgba(229,229,229,${0.08 + (idx / ALL_CRACKS.length) * 0.18})`}
                strokeWidth="0.8"
              />
            ))}
          </svg>

          {/* Header */}
          <div className="flex justify-between items-start z-10">
            <div>
              <span className="font-whisper text-[9px] tracking-[0.35em] opacity-35 uppercase">Chamber VI</span>
              <h2 className="font-oracle italic text-5xl md:text-7xl text-presence/90 mt-1 leading-none">Reaction</h2>
            </div>
            <div className="text-right">
              <span className="font-whisper text-[8px] tracking-[0.2em] opacity-30 uppercase">Tension</span>
              <p className={`font-architect text-xs mt-1 transition-colors duration-500 ${isCollapsed ? 'text-excess animate-pulse' : tensionPct > 50 ? 'text-desire font-bold' : 'text-presence/60'}`}>
                {isCollapsed ? 'STRUCTURAL COLLAPSE' : `${tensionPct}%`}
              </p>
            </div>
          </div>

          {/* Central tension core */}
          <div className="flex flex-col items-center justify-center flex-1 z-10 relative">
            <motion.div
              animate={isCollapsed ? { scale: [1, 0], rotate: [0, 45], opacity: [1, 0] } : { scale: coreScale }}
              transition={isCollapsed ? { duration: 1.5, ease: 'easeOut' } : { type: 'spring', stiffness: 100 }}
              className={`w-52 h-52 md:w-64 md:h-64 border flex flex-col items-center justify-center transition-all duration-[1s] ${
                isCollapsed
                  ? 'border-red-600 bg-red-950/20 shadow-[0_0_35px_rgba(255,0,0,0.3)]'
                  : tensionPct > 65
                  ? 'border-desire/60 bg-desire/[0.01] shadow-[0_0_25px_rgba(212,175,55,0.08)]'
                  : 'border-presence/10'
              }`}
            >
              <span className="font-whisper text-[8px] tracking-[0.3em] opacity-30 uppercase mb-1">
                {isCollapsed ? 'RUPTURED' : tensionPct > 50 ? 'CRITICAL STRUCTURAL THREAD' : 'TENSION CORE'}
              </span>
              <span className="font-oracle italic text-2xl text-presence/90">
                {isCollapsed ? 'Ruined' : `${tensionPct}%`}
              </span>
              {!isCollapsed && tensionPct > 70 && (
                <span className="font-whisper text-[7px] tracking-[0.15em] opacity-20 uppercase mt-3 text-center max-w-[180px] leading-relaxed animate-pulse">
                  WARNING: DESTRUCTIVE ACCELERATION DETECTED
                </span>
              )}
            </motion.div>

            {/* Shatter particles */}
            {isCollapsed && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {Array.from({ length: 16 }).map((_, idx) => {
                  const angle = (idx / 16) * Math.PI * 2;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ x: 0, y: 0, opacity: 1 }}
                      animate={{ x: Math.cos(angle) * 160, y: Math.sin(angle) * 160, opacity: 0, scale: 0.1 }}
                      transition={{ duration: 2.8, ease: 'easeOut' }}
                      className="absolute w-4 h-4 border border-excess/50 rotate-45"
                    />
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer hint */}
          {!isCollapsed && (
            <div className="w-full text-center z-10">
              <p className="font-whisper text-[8px] tracking-[0.35em] opacity-20 uppercase">
                ↓ Scroll to fracture — each movement cracks the surface
              </p>
            </div>
          )}
        </div>

        <ReflectionCard
          visible={isCollapsed}
          label="VI — Reaction"
          insight="Rage destroys the very vessel that contains it, leaving only hollow fractures."
          tag="Wrath"
        />
      </div>
    </section>
  );
};

export default Chamber6Reaction;
