"use client";

import React, { useEffect, useRef, useState } from 'react';
import { useWitness } from '@/hooks/useWitness';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { sound } from '@/lib/sound';
import { motion, AnimatePresence } from 'framer-motion';
import { ReflectionCard } from '@/components/ui/ReflectionCard';

export const Chamber3Stimulation: React.FC = () => {
  const { incrementFrequency, frequencies } = useWitness();
  const containerRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(containerRef as React.RefObject<HTMLElement>);
  const [breathSurprise, setBreathSurprise] = useState(false);

  const pct = Math.floor(progress * 100);
  const isCollapsed = progress >= 0.95;

  // SVG ring: dashoffset
  const CIRCUMFERENCE = 600;
  const dashOffset = CIRCUMFERENCE - (CIRCUMFERENCE * Math.min(progress / 0.95, 1));

  // Orb glow intensity
  const glowStrength = Math.floor(progress * 80);
  const orbScale = 1 + progress * 0.22;

  // Sync frequency
  useEffect(() => {
    const target = Math.floor(progress * 100);
    const current = frequencies[3] || 1;
    if (target > current) incrementFrequency(3, target - current);
  }, [progress]);

  // Sound milestones & sudden sensory shock trigger
  useEffect(() => {
    if (pct >= 60 && pct <= 63 && !breathSurprise) {
      setBreathSurprise(true);
      sound.playBreathSwell(false);
      sound.playGlassResonance(220); // deep luxury low frequency hum
    }
    if (pct < 55 && breathSurprise) {
      setBreathSurprise(false);
    }
    if (pct === 30) sound.playBreathSwell(true);
    if (pct === 90) sound.playGlassResonance(330);
  }, [pct, breathSurprise]);

  return (
    <section
      ref={containerRef}
      id="chamber-3"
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

      {/* Dynamic luxury gold visual flash overlay */}
      {pct >= 60 && pct <= 64 && (
        <div className="absolute inset-0 z-50 pointer-events-none bg-[#d4af37]/20 mix-blend-color-dodge animate-lightning-flash" />
      )}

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
            className="absolute top-0 left-0 h-[1px] bg-desire/50 z-20 transition-all duration-150"
            style={{ width: `${pct}%` }}
          />

          {/* Header */}
          <div className="flex justify-between items-start z-10">
            <div>
              <span className="font-whisper text-[9px] tracking-[0.35em] opacity-35 uppercase">Chamber III</span>
              <h2 className="font-oracle italic text-5xl md:text-7xl text-presence/90 mt-1 leading-none">Stimulation</h2>
            </div>
            <div className="text-right">
              <span className="font-whisper text-[8px] tracking-[0.2em] opacity-30 uppercase">Amplitude</span>
              <p className={`font-architect text-xs mt-1 transition-colors duration-500 ${pct > 50 ? 'text-desire' : 'text-presence/60'}`}>
                {pct}%
              </p>
            </div>
          </div>

          {/* Central orb */}
          <div className="flex flex-col items-center justify-center flex-1 z-10 relative">
            <div className="relative flex items-center justify-center">
              {/* Double decorative luxury gold rings */}
              <svg
                className="absolute -rotate-90 pointer-events-none"
                width="360"
                height="360"
                viewBox="0 0 320 320"
              >
                {/* Outer decorative track */}
                <circle
                  cx="160" cy="160" r="154"
                  fill="none"
                  stroke="rgba(212,175,55,0.03)"
                  strokeWidth="1.2"
                  strokeDasharray="4, 12"
                  className={pct >= 60 ? 'animate-spin' : ''}
                  style={{ animationDuration: '40s' }}
                />
                {/* Main Track */}
                <circle
                  cx="160" cy="160" r="146"
                  fill="none"
                  stroke="rgba(229,229,229,0.06)"
                  strokeWidth="1"
                />
                {/* Progress ring */}
                <circle
                  cx="160" cy="160" r="146"
                  fill="none"
                  stroke={pct >= 60 ? '#d4af37' : 'rgba(229,229,229,0.3)'}
                  strokeWidth="2.0"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 0.3s linear, stroke 1s ease' }}
                />
              </svg>

              {/* Orb */}
              <motion.div
                animate={{ scale: [orbScale, orbScale * 1.05, orbScale] }}
                transition={{ repeat: Infinity, duration: pct >= 60 ? 2.5 : 6, ease: 'easeInOut' }}
                className={`w-52 h-52 md:w-64 md:h-64 rounded-full flex flex-col items-center justify-center border transition-all duration-[1s] ${
                  pct >= 60
                    ? 'border-desire bg-desire/[0.04] shadow-[0_0_35px_rgba(212,175,55,0.25)]'
                    : pct > 30
                    ? 'border-desire/40 bg-desire/[0.02]'
                    : 'border-presence/10 bg-presence/[0.01]'
                }`}
                style={{
                  boxShadow: `0 0 ${glowStrength}px rgba(212,175,55,0.18)`,
                }}
              >
                <span className={`font-whisper text-[8px] tracking-[0.4em] uppercase select-none mb-2 transition-colors ${pct >= 60 ? 'text-desire font-bold' : 'opacity-30'}`}>
                  {pct >= 60 ? 'FREQUENCY BURST' : 'SENSORY RESONATOR'}
                </span>
                <span className="font-oracle italic text-2xl md:text-3xl text-presence/95 select-none tracking-widest">
                  {pct}%
                </span>
              </motion.div>
            </div>
          </div>

          {/* Footer hint */}
          <div className="w-full text-center z-10">
            <p className="font-whisper text-[8px] tracking-[0.35em] opacity-20 uppercase">
              ↓ Scroll to charge the orb — feel the frequency build
            </p>
          </div>
        </div>

        <ReflectionCard
          visible={isCollapsed}
          label="III — Stimulation"
          insight="Pleasure without limit doesn't become pain. It becomes the new silence."
          tag="Lust"
        />
      </div>
    </section>
  );
};

export default Chamber3Stimulation;
