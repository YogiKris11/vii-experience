"use client";

import React, { useEffect, useRef, useState } from 'react';
import { useWitness } from '@/hooks/useWitness';
import { sound } from '@/lib/sound';
import { motion, AnimatePresence } from 'framer-motion';

import Chamber1Identity from '@/components/sections/Chamber1Identity';
import Chamber2Consumption from '@/components/sections/Chamber2Consumption';
import Chamber3Stimulation from '@/components/sections/Chamber3Stimulation';
import Chamber4Comparison from '@/components/sections/Chamber4Comparison';
import Chamber5Overload from '@/components/sections/Chamber5Overload';
import Chamber6Reaction from '@/components/sections/Chamber6Reaction';
import Chamber7Escape from '@/components/sections/Chamber7Escape';
import Epilogue from '@/components/sections/Epilogue';

// Sub-labels for each sin
const CHAMBER_LABELS = [
  { roman: 'I', title: 'Identity', sin: 'Pride' },
  { roman: 'II', title: 'Consumption', sin: 'Greed' },
  { roman: 'III', title: 'Stimulation', sin: 'Lust' },
  { roman: 'IV', title: 'Comparison', sin: 'Envy' },
  { roman: 'V', title: 'Overload', sin: 'Gluttony' },
  { roman: 'VI', title: 'Reaction', sin: 'Wrath' },
  { roman: 'VII', title: 'Escape', sin: 'Sloth' },
];

export default function Home() {
  const { started, startExperience, activeChamber, setActiveChamber } = useWitness();
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [prologueReady, setPrologueReady] = useState(false);

  // Stagger the prologue lines in elegantly
  useEffect(() => {
    const t = setTimeout(() => setPrologueReady(true), 200);
    return () => clearTimeout(t);
  }, []);

  // Scroll tracking to update active chamber
  useEffect(() => {
    if (!started || activeChamber === 8) return;

    const handleScrollTracking = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      sectionRefs.current.forEach((ref, index) => {
        if (!ref) return;
        const top = ref.offsetTop;
        const bottom = top + ref.offsetHeight;
        if (scrollPosition >= top && scrollPosition < bottom) {
          const chamberIndex = index + 1;
          if (activeChamber !== chamberIndex) {
            setActiveChamber(chamberIndex);
            sound.setChamber(chamberIndex);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScrollTracking, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollTracking);
  }, [started, activeChamber]);

  const handleDescend = () => {
    sound.init();
    sound.setSilence(false, 1.2);
    sound.setChamber(1);
    startExperience();
  };

  return (
    <div className="relative min-h-screen bg-obsidian text-presence">

      {/* ─── PROLOGUE ─── */}
      <AnimatePresence>
        {!started && (
          <motion.div
            key="prologue"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            className="fixed inset-0 w-full h-full bg-[#000] flex flex-col items-center justify-center text-center p-8 z-[9990] select-none overflow-hidden"
          >
            {/* Ornamental top rule */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 2.2, delay: 0.4, ease: 'easeOut' }}
              className="absolute top-16 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-desire/40 to-transparent origin-top"
            />

            {/* Bottom ornamental rule */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 2.2, delay: 0.4, ease: 'easeOut' }}
              className="absolute bottom-16 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-t from-transparent via-desire/40 to-transparent origin-bottom"
            />

            <div className="flex flex-col items-center gap-10 max-w-lg">

              {/* VII — The Title */}
              <motion.div
                initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 2.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-3"
              >
                <span className="font-whisper text-[9px] tracking-[0.5em] text-desire/60 uppercase">
                  A Psychological Installation
                </span>
                <h1 className="font-oracle font-light text-[9rem] md:text-[12rem] tracking-[0.05em] text-presence leading-none"
                  style={{ textShadow: '0 0 80px rgba(212,175,55,0.08)' }}
                >
                  VII
                </h1>
              </motion.div>

              {/* Thesis line */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.8, delay: 1.4, ease: 'easeOut' }}
                className="font-oracle italic text-lg md:text-xl text-presence/55 leading-relaxed tracking-wide max-w-sm"
              >
                "The distance between desire and destruction<br />
                is measured in repetition."
              </motion.p>

              {/* Sub-statement */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2, delay: 2.2 }}
                className="flex flex-col gap-1.5 font-oracle italic text-sm text-presence/30 tracking-wider"
              >
                <p>Seven frequencies.</p>
                <p>Each one is beautiful.</p>
                <p>Each one, in excess, is you.</p>
              </motion.div>

              {/* Chapter index — subtle horizontal list */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.8, delay: 2.9 }}
                className="flex items-center gap-6 flex-wrap justify-center"
              >
                {CHAMBER_LABELS.map((c, i) => (
                  <span key={i} className="font-whisper text-[7px] tracking-[0.25em] text-presence/20 uppercase">
                    {c.roman} — {c.title}
                  </span>
                ))}
              </motion.div>

              {/* Descend CTA */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.4, delay: 3.6 }}
                className="flex flex-col items-center gap-3 mt-4"
              >
                <button
                  onClick={handleDescend}
                  className="group relative font-whisper text-[10px] tracking-[0.5em] text-presence/70 uppercase cursor-pointer transition-all duration-500 hover:text-desire hover:tracking-[0.6em]"
                >
                  <span className="relative z-10">Enter the Experience</span>
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-desire group-hover:w-full transition-all duration-500" />
                </button>
                <span className="font-whisper text-[7px] tracking-[0.2em] text-presence/15 uppercase">
                  Enable sound for full immersion
                </span>
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── CORE CHAMBERS ─── */}
      {started && activeChamber < 8 && (
        <div className="w-full flex flex-col">
          <div ref={el => { sectionRefs.current[0] = el; }}><Chamber1Identity /></div>
          <div ref={el => { sectionRefs.current[1] = el; }}><Chamber2Consumption /></div>
          <div ref={el => { sectionRefs.current[2] = el; }}><Chamber3Stimulation /></div>
          <div ref={el => { sectionRefs.current[3] = el; }}><Chamber4Comparison /></div>
          <div ref={el => { sectionRefs.current[4] = el; }}><Chamber5Overload /></div>
          <div ref={el => { sectionRefs.current[5] = el; }}><Chamber6Reaction /></div>
          <div ref={el => { sectionRefs.current[6] = el; }}><Chamber7Escape /></div>
        </div>
      )}

      {/* ─── EPILOGUE ─── */}
      {started && activeChamber === 8 && <Epilogue />}
    </div>
  );
}
