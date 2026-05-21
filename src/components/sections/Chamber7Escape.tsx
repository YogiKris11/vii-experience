"use client";

import React, { useEffect, useRef, useState } from 'react';
import { useWitness } from '@/hooks/useWitness';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { sound } from '@/lib/sound';
import { motion, AnimatePresence } from 'framer-motion';
import { ReflectionCard } from '@/components/ui/ReflectionCard';

export const Chamber7Escape: React.FC = () => {
  const { incrementFrequency, frequencies, setActiveChamber, recordInteraction } = useWitness();
  const containerRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(containerRef as React.RefObject<HTMLElement>);
  const transitionRef = useRef(false);
  const [surpriseTriggered, setSurpriseTriggered] = useState(false);

  const pct = Math.floor(progress * 100);
  const isCollapsed = progress >= 0.95;

  // Door visibility — barely visible at 0%, fully glowing at 90%+
  const doorOpacity = Math.max(0.04, Math.pow(progress, 0.6));
  const doorGlow = Math.floor(progress * 45);

  // Sync frequency
  useEffect(() => {
    const target = Math.floor(progress * 100);
    const current = frequencies[7] || 1;
    if (target > current) incrementFrequency(7, target - current);
  }, [progress]);

  // Sudden Surprise Trigger at 84% - 90% scroll: brilliant golden flare and wind resonance
  useEffect(() => {
    if (pct >= 84 && pct <= 92 && !surpriseTriggered) {
      setSurpriseTriggered(true);
      sound.playBreathSwell(true);
      sound.playGlassResonance(165); // resonant low-mid seventh note
    }
    if (pct < 75 && surpriseTriggered) {
      setSurpriseTriggered(false);
    }
  }, [pct, surpriseTriggered]);

  // Auto-transition to Epilogue at 95%+ scroll
  useEffect(() => {
    if (progress >= 0.95 && !transitionRef.current) {
      transitionRef.current = true;
      sound.playGlassResonance(110);
      incrementFrequency(7, 100);
      recordInteraction('escape_door_crossed_chamber7', { progress, timestamp: Date.now() });

      setTimeout(() => {
        setActiveChamber(8);
      }, 3400); // let reflection fully breathe
    }
  }, [progress]);

  // Sound milestones
  useEffect(() => {
    if (pct === 30) sound.playBreathSwell(false);
    if (pct === 70) sound.playGlassResonance(220);
  }, [pct]);

  return (
    <section
      ref={containerRef}
      id="chamber-7"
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

      {/* Sudden Golden Beam / Flash Surprise */}
      {pct >= 84 && pct <= 92 && (
        <div className="absolute inset-0 z-50 pointer-events-none bg-gradient-to-t from-[#d4af37]/15 via-white/5 to-transparent mix-blend-color-dodge animate-lightning-flash" />
      )}

      <div
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-20 px-8 md:px-20 transition-colors duration-[4s]"
        style={{
          backgroundColor: isCollapsed ? '#000000' : 'rgba(8,8,8,0.96)'
        }}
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
            className="absolute top-0 left-0 h-[1px] bg-presence/30 z-20 transition-all duration-150"
            style={{ width: `${pct}%` }}
          />

          {/* Header */}
          <div className="flex justify-between items-start z-10">
            <div>
              <span className="font-whisper text-[9px] tracking-[0.35em] opacity-35 uppercase">Chamber VII</span>
              <h2 className="font-oracle italic text-5xl md:text-7xl text-presence/90 mt-1 leading-none">Escape</h2>
            </div>
            <div className="text-right">
              <span className="font-whisper text-[8px] tracking-[0.2em] opacity-30 uppercase">Escape Index</span>
              <p className="font-architect text-xs mt-1 text-presence/50">
                {isCollapsed ? 'CROSSING' : `${pct}%`}
              </p>
            </div>
          </div>

          {/* Central door */}
          <div className="flex flex-col items-center justify-center flex-1 z-10 relative">
            <motion.div
              animate={isCollapsed ? { scale: [1, 24], opacity: [1, 0] } : {}}
              transition={{ duration: 2.5, ease: 'easeIn' }}
              className="relative flex flex-col items-center"
            >
              {/* Wire door - scaled larger for extra cinema */}
              <div
                className="w-24 h-52 border border-presence/20 flex flex-col items-center justify-center relative transition-all duration-700"
                style={{
                  opacity: doorOpacity,
                  borderColor: pct >= 84
                    ? '#d4af37'
                    : progress > 0.7
                    ? `rgba(212,175,55,${0.2 + progress * 0.6})`
                    : `rgba(229,229,229,${doorOpacity * 0.4})`,
                  boxShadow: progress > 0.5 ? `0 0 ${doorGlow}px rgba(212,175,55,0.22)` : 'none',
                }}
              >
                {/* Nucleus / Lens Flare Effect */}
                <div
                  className="w-1.5 h-1.5 rounded-full transition-all duration-700"
                  style={{
                    backgroundColor: pct >= 84 ? '#ffffff' : progress > 0.6 ? '#d4af37' : 'rgba(229,229,229,0.2)',
                    boxShadow: pct >= 84
                      ? '0 0 45px 15px rgba(212,175,55,0.7), 0 0 100px 30px rgba(255,255,255,0.9)'
                      : progress > 0.6
                      ? `0 0 ${Math.floor(progress * 25)}px #d4af37`
                      : 'none',
                    transform: pct >= 84 ? 'scale(4.0)' : `scale(${1 + progress * 1.8})`,
                  }}
                />
                <div
                  className="absolute bottom-3 font-whisper text-[7px] tracking-[0.25em] uppercase"
                  style={{ opacity: doorOpacity * 0.5 }}
                >
                  VII
                </div>
              </div>

              {/* Distance text */}
              <div
                className="mt-10 text-center font-whisper text-[8px] tracking-[0.25em] uppercase leading-relaxed transition-all duration-700"
                style={{ opacity: Math.min(0.6, doorOpacity * 0.9) }}
              >
                {isCollapsed ? 'Releasing parameters...' : pct >= 84 ? 'THE THRESHOLD IS OPEN. DESCENT PENDING.' : 'Something waits beyond the threshold.'}
              </div>
            </motion.div>
          </div>

          {/* Footer hint */}
          {!isCollapsed && (
            <div className="w-full text-center z-10">
              <p className="font-whisper text-[8px] tracking-[0.35em] opacity-20 uppercase">
                ↓ Scroll toward the door — it opens as you approach
              </p>
            </div>
          )}
        </div>

        <ReflectionCard
          visible={isCollapsed}
          label="VII — Escape"
          insight="A life avoided is a life on pause. True freedom is not the absence of limits."
          tag="Sloth"
        />
      </div>
    </section>
  );
};

export default Chamber7Escape;
