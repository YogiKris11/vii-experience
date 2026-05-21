"use client";

import React, { useEffect, useRef, useState } from 'react';
import { useWitness } from '@/hooks/useWitness';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { sound } from '@/lib/sound';
import { motion, AnimatePresence } from 'framer-motion';
import { ReflectionCard } from '@/components/ui/ReflectionCard';

export const Chamber5Overload: React.FC = () => {
  const { incrementFrequency, frequencies, recordInteraction } = useWitness();
  const containerRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(containerRef as React.RefObject<HTMLElement>);

  const [silenceTriggered, setSilenceTriggered] = useState(false);
  const [preSilenceAlarm, setPreSilenceAlarm] = useState(false);
  const [silencePassed, setSilencePassed] = useState(false);
  const [silenceCountdown, setSilenceCountdown] = useState(4);
  const silenceRef = useRef(false);

  const pct = Math.floor(progress * 100);
  const isCollapsed = progress >= 0.95;

  // Feed items scale with progress
  const signalCount = Math.min(25, 8 + Math.floor(progress * 22));
  const signals = Array.from({ length: signalCount }, (_, i) => `Signal Container #[${1000 + i}]`);

  // Saturation layers (peripheral noise text)
  const layerCount = Math.min(5, Math.floor(progress * 6));

  // Sync frequency
  useEffect(() => {
    const target = Math.floor(progress * 100);
    const current = frequencies[5] || 1;
    if (target > current) incrementFrequency(5, target - current);
  }, [progress]);

  // Silence test triggers once at ~58% scroll with a sudden cinematic alert shock
  useEffect(() => {
    if (pct >= 56 && pct <= 62 && !silenceRef.current && !isCollapsed) {
      silenceRef.current = true;
      setPreSilenceAlarm(true);
      sound.playTick(400, 0.15); // heavy buzz
      sound.playPhaseDissonance(180, 5);

      // Pre-alarm warning runs for 1.2s before dropping into dead silence
      setTimeout(() => {
        setPreSilenceAlarm(false);
        setSilenceTriggered(true);
        setSilenceCountdown(4);
        sound.setSilence(true, 0.2); // drop into dead silence!

        let count = 4;
        const interval = setInterval(() => {
          count -= 1;
          setSilenceCountdown(count);
          if (count <= 0) {
            clearInterval(interval);
            setSilenceTriggered(false);
            setSilencePassed(true);
            sound.setSilence(false, 0.8);
            incrementFrequency(5, 12);
            recordInteraction('silence_passed_chamber5', { timestamp: Date.now() });
          }
        }, 1000);
      }, 1200);
    }
  }, [pct, isCollapsed]);

  // Sound milestones
  useEffect(() => {
    if (pct === 30) sound.playTick(900, 0.04);
    if (pct === 70) sound.playTick(700, 0.05);
  }, [pct]);

  return (
    <section
      ref={containerRef}
      id="chamber-5"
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

      {/* Heavy red screen shake alarm during pre-silence shock */}
      {preSilenceAlarm && (
        <div className="absolute inset-0 z-50 pointer-events-none bg-red-950/30 border border-red-600/50 animate-screenshake flex items-center justify-center">
          <div className="text-center">
            <h3 className="font-oracle italic text-3xl md:text-5xl text-red-500 tracking-widest animate-pulse">CRITICAL OVERLOAD</h3>
            <p className="font-whisper text-[10px] tracking-[0.4em] text-presence mt-2">[ BUFFER CAPACITY BREACHED — VOID TRIGGERING ]</p>
          </div>
        </div>
      )}

      <div
        className={`sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-20 px-8 md:px-20 transition-colors duration-[3s] ${preSilenceAlarm ? 'animate-screenshake' : ''}`}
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
          <div className="flex justify-between items-start z-20">
            <div>
              <span className="font-whisper text-[9px] tracking-[0.35em] opacity-35 uppercase">Chamber V</span>
              <h2 className="font-oracle italic text-5xl md:text-7xl text-presence/90 mt-1 leading-none">Overload</h2>
            </div>
            <div className="text-right">
              <span className="font-whisper text-[8px] tracking-[0.2em] opacity-30 uppercase">Saturation</span>
              <p className={`font-architect text-xs mt-1 transition-colors duration-500 ${isCollapsed ? 'text-excess' : silenceTriggered ? 'text-desire animate-pulse' : pct > 50 ? 'text-desire' : 'text-presence/60'}`}>
                {isCollapsed ? 'IMPLODED' : silenceTriggered ? 'DEAD SILENCE...' : `${pct}%`}
              </p>
            </div>
          </div>

          {/* Feed container */}
          <div className="flex items-center justify-center flex-1 z-10 relative">
            {/* Peripheral noise layers */}
            {!isCollapsed && layerCount > 1 && Array.from({ length: layerCount - 1 }).map((_, idx) => (
              <div
                key={idx}
                className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 select-none"
                style={{
                  transform: `rotate(${idx * 40}deg) scale(${1 + idx * 0.12})`,
                  fontSize: `${7 + idx}px`,
                }}
              >
                <div className="font-whisper tracking-[0.4em] text-desire uppercase text-center max-w-xl">
                  {'INF-FEED SATURATED — '.repeat(6)}
                </div>
              </div>
            ))}

            {/* Signal feed box */}
            <div
              className={`w-full max-w-[500px] h-[320px] border border-presence/10 glass-container overflow-hidden relative transition-all duration-1000 ${
                isCollapsed ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
              } ${silenceTriggered || preSilenceAlarm ? 'opacity-0 scale-95' : ''}`}
            >
              <div className="p-4 flex flex-col gap-2 overflow-hidden h-full">
                {signals.map((item, idx) => (
                  <div
                    key={idx}
                    className="px-3 py-2 border border-presence/5 flex items-center justify-between flex-shrink-0"
                    style={{ opacity: Math.max(0.3, 1 - idx * 0.02) }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-desire rounded-full flex-shrink-0" />
                      <span className="font-architect text-[10px] tracking-wider uppercase text-presence/65">{item}</span>
                    </div>
                    <span className="font-whisper text-[7px] opacity-25 uppercase">packet</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Silence overlay */}
            <AnimatePresence>
              {silenceTriggered && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-obsidian-pure z-30 pointer-events-none"
                >
                  <span className="w-12 h-12 rounded-full border border-desire/30 animate-ping mb-6" />
                  <h3 className="font-oracle italic text-3xl md:text-4xl text-presence/95 tracking-widest text-center">Can you sit in silence?</h3>
                  <p className="font-whisper text-[9px] tracking-[0.35em] text-desire uppercase mt-3">
                    STOP SCROLLING — UNTIL TIME DECAYS
                  </p>
                  {/* Countdown bar */}
                  <div className="w-56 h-[1px] bg-presence/10 mt-6">
                    <motion.div
                      initial={{ width: '100%' }}
                      animate={{ width: '0%' }}
                      transition={{ duration: 4, ease: 'linear' }}
                      className="h-full bg-desire"
                    />
                  </div>
                  <span className="font-whisper text-[8px] tracking-[0.2em] opacity-35 uppercase mt-3">
                    {silenceCountdown}s remaining
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Collapse point */}
            {isCollapsed && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-2.5 h-2.5 rounded-full bg-desire shadow-[0_0_35px_#d4af37]"
              />
            )}
          </div>

          {/* Footer hint */}
          {!isCollapsed && (
            <div className="w-full text-center z-20">
              <p className="font-whisper text-[8px] tracking-[0.35em] opacity-20 uppercase">
                ↓ Scroll to saturate the signal feed — obey the silence when asked
              </p>
            </div>
          )}
        </div>

        <ReflectionCard
          visible={isCollapsed}
          label="V — Overload"
          insight="The mind was never designed for infinity. It was designed for meaning."
          tag="Gluttony"
        />
      </div>
    </section>
  );
};

export default Chamber5Overload;
