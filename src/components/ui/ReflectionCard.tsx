"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ReflectionCardProps {
  visible: boolean;
  /** e.g. "I — Identity" */
  label: string;
  /** Short philosophical insight */
  insight: string;
  /** One-word summary of what was observed */
  tag: string;
}

/**
 * Cinematic reflection overlay that fades in when a chamber reaches collapse state.
 * Renders inside the chamber's sticky viewport at the bottom half of the screen.
 */
export const ReflectionCard: React.FC<ReflectionCardProps> = ({
  visible,
  label,
  insight,
  tag,
}) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="reflection"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-0 bottom-0 z-30 flex flex-col items-center justify-end pb-20 px-6 pointer-events-none"
        >
          {/* Hairline separator */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, delay: 0.4, ease: 'easeOut' }}
            className="w-24 h-px bg-desire/40 mb-8 origin-center"
          />

          {/* Label */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1.2 }}
            className="font-whisper text-[7px] tracking-[0.45em] text-desire/50 uppercase mb-3"
          >
            {label} — Observed
          </motion.span>

          {/* Main insight line */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1.6 }}
            className="font-oracle italic text-xl md:text-2xl text-presence/85 text-center max-w-md leading-relaxed tracking-wide mb-5"
          >
            {insight}
          </motion.p>

          {/* Large Luxurious Cinematic Sin Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-col items-center gap-2 select-none"
          >
            <span className="font-whisper text-[6px] tracking-[0.6em] text-presence/35 uppercase">
              — The Frequency of —
            </span>
            <h3 
              className="font-oracle text-3xl md:text-5xl text-desire tracking-[0.65em] md:tracking-[0.8em] pl-[0.65em] md:pl-[0.8em] font-light uppercase text-center transition-all duration-[1s]"
              style={{ textShadow: '0 0 35px rgba(212,175,55,0.2)' }}
            >
              {tag}
            </h3>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ReflectionCard;
