"use client";

import React, { useEffect, useRef, useState } from 'react';
import { useWitness } from '@/hooks/useWitness';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { sound } from '@/lib/sound';
import { motion, AnimatePresence } from 'framer-motion';
import { ReflectionCard } from '@/components/ui/ReflectionCard';

export const Chamber2Consumption: React.FC = () => {
  const { incrementFrequency, frequencies } = useWitness();
  const containerRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(containerRef as React.RefObject<HTMLElement>);
  const [alarmTriggered, setAlarmTriggered] = useState(false);

  const pct = Math.floor(progress * 100);
  const isCollapsed = progress >= 0.95;

  // Exponential score: 0 → enormous number
  const score = Math.floor(Math.pow(progress * 100, 2.8));

  // Sync frequency with scroll
  useEffect(() => {
    const target = Math.floor(progress * 100);
    const current = frequencies[2] || 1;
    if (target > current) incrementFrequency(2, target - current);
  }, [progress]);

  // Cinematic surprise trigger when approaching limit
  useEffect(() => {
    if (pct >= 82 && pct <= 89 && !alarmTriggered) {
      setAlarmTriggered(true);
      sound.playTick(1500, 0.12);
      sound.playPhaseDissonance(440, 4);
    }
    if (pct < 80 && alarmTriggered) {
      setAlarmTriggered(false);
    }
    if (pct === 40) sound.playTick(600, 0.06);
    if (pct === 70) sound.playTick(900, 0.07);
    if (pct === 90) sound.playTick(1200, 0.08);
  }, [pct, alarmTriggered]);

  // Gold fill height (from bottom)
  const goldFillPercent = Math.min(100, progress * 110);

  return (
    <section
      ref={containerRef}
      id="chamber-2"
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

      {/* Sudden alarm flash overlay */}
      {pct >= 82 && pct <= 88 && (
        <div className="absolute inset-0 z-50 pointer-events-none bg-red-950/20 animate-screenshake" />
      )}

      <div
        className={`sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-20 px-8 md:px-20 transition-all duration-[3s] ${alarmTriggered && !isCollapsed ? 'animate-screenshake border-r border-l border-red-500/20' : ''}`}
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

          {/* Gold fill rising from bottom — very subtle */}
          <div
            className="absolute bottom-0 left-0 w-full pointer-events-none z-0 transition-all duration-500"
            style={{
              height: `${goldFillPercent}%`,
              background: 'linear-gradient(to top, rgba(212,175,55,0.04), transparent)',
            }}
          />

          {/* Header */}
          <div className="flex justify-between items-start z-10">
            <div>
              <span className="font-whisper text-[9px] tracking-[0.35em] opacity-35 uppercase">Chamber II</span>
              <h2 className="font-oracle italic text-5xl md:text-7xl text-presence/90 mt-1 leading-none">Consumption</h2>
            </div>
            <div className="text-right">
              <span className="font-whisper text-[8px] tracking-[0.2em] opacity-30 uppercase">Accumulation</span>
              <p className={`font-architect text-xs mt-1 transition-colors duration-500 ${alarmTriggered ? 'text-red-500 animate-pulse font-bold' : pct > 50 ? 'text-desire' : 'text-presence/60'}`}>
                {alarmTriggered ? 'SYSTEM SATURATING' : `${pct}%`}
              </p>
            </div>
          </div>

          {/* Central counter */}
          <div className="flex flex-col items-center justify-center flex-1 z-10 relative">
            {/* Surprise alarm banner */}
            <AnimatePresence>
              {alarmTriggered && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-0 font-whisper text-[9px] tracking-[0.4em] text-red-500 uppercase border border-red-500/40 bg-red-950/20 px-4 py-2 rounded-sm text-center max-w-xs leading-relaxed mb-6"
                >
                  [ WARNING: ACCUMULATIVE BURST IN PROGRESS ]
                </motion.div>
              )}
            </AnimatePresence>

            <span className="font-whisper text-[9px] tracking-[0.4em] opacity-25 uppercase mb-4">
              Total Acquisition
            </span>

            <motion.div
              className={`font-architect font-thin select-none transition-all duration-500 text-center leading-none ${
                alarmTriggered
                  ? 'text-7xl md:text-9xl text-red-500 drop-shadow-[0_0_20px_rgba(255,0,0,0.3)] animate-pulse'
                  : pct > 60
                  ? 'text-7xl md:text-9xl text-desire'
                  : 'text-6xl md:text-8xl text-presence/80'
              }`}
            >
              {score.toLocaleString()}
            </motion.div>

            {/* Progress bar below counter */}
            <div className="w-64 h-[1px] bg-presence/10 mt-10 relative overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${alarmTriggered ? 'bg-red-500' : 'bg-desire'}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          {/* Aspirational sub-metrics */}
          {pct > 10 && (
            <div className="flex justify-center gap-16 z-10 mb-4">
              <div className="text-center">
                <span className="font-whisper text-[7px] tracking-[0.2em] opacity-20 uppercase block">Rate of Return</span>
                <span className={`font-architect text-xs transition-colors ${alarmTriggered ? 'text-red-400' : 'text-presence/50'}`}>
                  +{Math.floor(score * 0.0015)}%
                </span>
              </div>
              <div className="text-center">
                <span className="font-whisper text-[7px] tracking-[0.2em] opacity-20 uppercase block">Utility Amplitude</span>
                <span className="font-architect text-xs text-presence/50">{Math.max(10, Math.floor(100 - pct * 0.8))}%</span>
              </div>
            </div>
          )}

          {/* Footer hint */}
          <div className="w-full text-center z-10">
            <p className="font-whisper text-[8px] tracking-[0.35em] opacity-20 uppercase">
              ↓ Scroll to accumulate — watch the number grow
            </p>
          </div>
        </div>

        <ReflectionCard
          visible={isCollapsed}
          label="II — Consumption"
          insight="The only thing that grows faster than what you have is what you want."
          tag="Greed"
        />
      </div>
    </section>
  );
};

export default Chamber2Consumption;
