"use client";

import React, { useEffect, useRef, useState } from 'react';
import { useWitness } from '@/hooks/useWitness';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { sound } from '@/lib/sound';
import { motion, AnimatePresence } from 'framer-motion';
import { ReflectionCard } from '@/components/ui/ReflectionCard';

interface Profile {
  id: string;
  name: string;
  score: number;
  trait: string;
  quote: string;
}

const PROFILES: Profile[] = [
  { id: 'P-01', name: 'Architect of Silence', score: 88, trait: 'Symmetrical, Smoked Chrome', quote: '"Look at how cleanly they navigate complexity."' },
  { id: 'P-02', name: 'The Perfect Geometry', score: 94, trait: 'Radially Balanced, Zero Noise', quote: '"Look at how effortlessly they command the room."' },
  { id: 'P-03', name: 'Pure Obsidian', score: 99, trait: 'Total Restraint, Zero Friction', quote: '"Look at how beautifully they exist without validation."' },
];

export const Chamber4Comparison: React.FC = () => {
  const { incrementFrequency, frequencies } = useWitness();
  const containerRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(containerRef as React.RefObject<HTMLElement>);
  const [glitchTriggered, setGlitchTriggered] = useState(false);

  const pct = Math.floor(progress * 100);
  const isCollapsed = progress >= 0.92;

  // How many profiles are visible
  const visibleProfiles = Math.min(3, Math.floor((progress / 0.88) * 3) + 1);

  // Trigger glitch surprise at 78-88% progress
  const activeGlitch = (pct >= 76 && pct <= 88) || isCollapsed;

  // Gauge bubble position (0=bottom, 100=top)
  const bubbleY = isCollapsed ? 110 : activeGlitch ? 50 : -Math.floor(visibleProfiles * 30 - 10);

  // Sync frequency
  useEffect(() => {
    const target = Math.floor(progress * 100);
    const current = frequencies[4] || 1;
    if (target > current) incrementFrequency(4, target - current);
  }, [progress]);

  // Sound as profiles reveal and sudden glitch trigger
  useEffect(() => {
    if (pct >= 76 && pct <= 80 && !glitchTriggered) {
      setGlitchTriggered(true);
      sound.playPhaseDissonance(330, 8); // loud dissonance
      sound.playTick(1800, 0.12);
    }
    if (pct < 70 && glitchTriggered) {
      setGlitchTriggered(false);
    }
    if (pct === 30) sound.playPhaseDissonance(220, 3);
    if (pct === 60) sound.playPhaseDissonance(275, 5);
  }, [pct, glitchTriggered]);

  return (
    <section
      ref={containerRef}
      id="chamber-4"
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

      {/* Glitch filter screen shake overlay */}
      {activeGlitch && !isCollapsed && (
        <div className="absolute inset-0 z-50 pointer-events-none bg-red-950/10 opacity-70 animate-screenshake" />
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
              <span className="font-whisper text-[9px] tracking-[0.35em] opacity-35 uppercase">Chamber IV</span>
              <h2 className="font-oracle italic text-5xl md:text-7xl text-presence/90 mt-1 leading-none">Comparison</h2>
            </div>
            <div className="text-right">
              <span className="font-whisper text-[8px] tracking-[0.2em] opacity-30 uppercase">Dissonance</span>
              <p className={`font-architect text-xs mt-1 transition-colors duration-500 ${isCollapsed ? 'text-excess' : activeGlitch ? 'text-red-500 animate-pulse font-bold' : pct > 50 ? 'text-desire' : 'text-presence/60'}`}>
                {isCollapsed ? 'ERASED' : activeGlitch ? 'IDENTITY CLASH' : `${pct}%`}
              </p>
            </div>
          </div>

          {/* Content grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1 z-10 mt-4">
            {/* Left: peer profiles */}
            <div className="lg:col-span-8 flex flex-col gap-4 w-full relative">
              
              {/* Warning glitch overlay */}
              <AnimatePresence>
                {activeGlitch && !isCollapsed && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#000]/90 z-20 flex flex-col items-center justify-center border border-red-500/30 p-8 text-center"
                  >
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-ping mb-3" />
                    <h3 className="font-oracle italic text-xl md:text-2xl text-red-500 tracking-wider mb-2">THREAD INTERFERENCE</h3>
                    <p className="font-whisper text-[8px] tracking-[0.25em] text-presence/60 uppercase max-w-sm leading-relaxed">
                      EGO PARAMETERS MERGING WITH TARGET THREADS. UNIQUE FEATURES ERASING.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {PROFILES.map((p, idx) => {
                const visible = isCollapsed || idx < visibleProfiles;
                const profile = activeGlitch
                  ? { ...p, id: 'P-00', name: 'THE IDENTICAL UNIT', score: 50, trait: 'Eroded Grid, Unified Tone', quote: '"Look at how they became you. Look at how you became them."' }
                  : p;
                const cardProgress = Math.max(0, Math.min(1, (progress - idx * 0.28) / 0.2));

                return (
                  <div
                    key={idx}
                    style={{
                      opacity: visible ? cardProgress : 0,
                      transform: `translateY(${(1 - cardProgress) * 16}px)`,
                      transition: 'none',
                    }}
                    className={`p-5 border transition-colors duration-700 w-full ${
                      isCollapsed
                        ? 'border-excess/20'
                        : idx === visibleProfiles - 1 && !isCollapsed
                        ? 'border-desire/40 bg-desire/[0.015]'
                        : 'border-presence/5'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-whisper text-[7px] tracking-[0.25em] opacity-30">{profile.id}</span>
                        <h3 className="font-architect font-light text-base text-presence/90 mt-0.5 uppercase tracking-wider">
                          {profile.name}
                        </h3>
                        <p className="font-whisper text-[8px] opacity-35 mt-1.5 tracking-wide uppercase">
                          {profile.trait}
                        </p>
                      </div>
                      <span className={`font-architect text-sm ${isCollapsed ? 'text-excess' : 'text-desire'}`}>
                        {profile.score}%
                      </span>
                    </div>
                    <div className="mt-3 border-t border-presence/5 pt-2.5">
                      <p className="font-oracle italic text-xs text-presence/45">{profile.quote}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: clinical gauge */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center glass-container border border-presence/5 p-5 min-h-[320px] relative mx-auto w-full max-w-[240px]">
              <span className="font-whisper text-[7px] tracking-[0.2em] opacity-30 uppercase absolute top-4">
                Your Position
              </span>

              {/* Gauge line */}
              <div className="h-52 w-[1px] bg-presence/12 relative flex items-center justify-center my-6">
                {/* Labels */}
                <div className="absolute -top-[80px] right-3 font-whisper text-[7px] opacity-30">ALPHA 99%</div>
                <div className="absolute -top-[45px] right-3 font-whisper text-[7px] opacity-30">BETA 94%</div>
                <div className="absolute -top-[10px] right-3 font-whisper text-[7px] opacity-30">GAMMA 88%</div>
                <div className="absolute top-[30px] right-3 font-whisper text-[7px] opacity-15">BASE 0%</div>

                {/* Bubble */}
                <motion.div
                  animate={{ y: activeGlitch ? 100 : bubbleY }}
                  transition={{ type: 'spring', stiffness: 60, damping: 12 }}
                  className={`absolute left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                    isCollapsed ? 'border-excess bg-excess/20' : activeGlitch ? 'border-red-500 bg-red-950/20' : 'border-desire bg-obsidian shadow-[0_0_12px_rgba(212,175,55,0.5)]'
                  }`}
                >
                  <div className={`w-1 h-1 rounded-full ${isCollapsed ? 'bg-excess' : activeGlitch ? 'bg-red-500' : 'bg-desire'}`} />
                </motion.div>
              </div>

              <div className="text-center">
                <p className={`font-architect text-[10px] tracking-widest uppercase transition-colors duration-700 ${isCollapsed ? 'text-excess' : activeGlitch ? 'text-red-500 font-bold' : 'text-presence/50'}`}>
                  {isCollapsed
                    ? 'ERASED'
                    : activeGlitch
                    ? 'COLLIDING'
                    : visibleProfiles === 1 ? 'ADJACENT TO GAMMA'
                    : visibleProfiles === 2 ? 'ADJACENT TO BETA'
                    : 'ADJACENT TO ALPHA'}
                </p>
              </div>
            </div>
          </div>

          {/* Footer hint */}
          {!isCollapsed && (
            <div className="w-full text-center z-10">
              <p className="font-whisper text-[8px] tracking-[0.35em] opacity-20 uppercase">
                ↓ Scroll to meet your peers — watch where you stand
              </p>
            </div>
          )}
        </div>

        <ReflectionCard
          visible={isCollapsed}
          label="IV — Comparison"
          insight="Comparison does not show you what to become. It erases what you are."
          tag="Envy"
        />
      </div>
    </section>
  );
};

export default Chamber4Comparison;
