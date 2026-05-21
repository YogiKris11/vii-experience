"use client";

import React, { useEffect, useState } from 'react';
import { useWitness } from '@/hooks/useWitness';
import { sound } from '@/lib/sound';
import { motion, AnimatePresence } from 'framer-motion';

export const Epilogue: React.FC = () => {
  const { getLingeredChamber } = useWitness();
  const [step, setStep] = useState(0);

  // Stop Lenis/effects, mute all ambient drones, and reveal final lines sequentially
  useEffect(() => {
    // Hard set sound engine parameters for ultimate silence
    sound.setSilence(true, 4); 

    // Remove lenis smooth scroll from HTML to freeze the page
    document.documentElement.classList.add('lenis-stopped');

    // Sequential timing triggers (PRD specified pauses: 4s, 6s, 8s)
    const timers = [
      setTimeout(() => setStep(1), 1000), // Arrival - line 1
      setTimeout(() => setStep(2), 5000), // Pause 4s -> balance list
      setTimeout(() => setStep(3), 11000), // Pause 6s -> "What are you feeding?"
      setTimeout(() => setStep(4), 19000), // Pause 8s -> Personalized Whisper
      setTimeout(() => setStep(5), 24000)  // Final Void Black Lockout
    ];

    return () => {
      timers.forEach(t => clearTimeout(t));
      document.documentElement.classList.remove('lenis-stopped');
    };
  }, []);

  return (
    <section 
      id="epilogue" 
      className="relative min-h-screen w-full bg-obsidian-pure flex flex-col items-center justify-center text-center p-8 z-[9995] select-none"
    >
      <div className="max-w-2xl flex flex-col gap-12 justify-center items-center">
        
        {/* Step 1: Thesis Oracle Reveal */}
        <AnimatePresence>
          {step >= 1 && step < 5 && (
            <motion.p
              initial={{ opacity: 0, filter: "blur(4px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.2 }}
              className="font-oracle italic text-3xl md:text-4xl text-presence/95 leading-relaxed"
            >
              "Every excess began as something human."
            </motion.p>
          )}
        </AnimatePresence>

        {/* Step 2: The Balance Lists */}
        <AnimatePresence>
          {step >= 2 && step < 5 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.8 }}
              className="flex flex-col gap-3 font-oracle italic text-lg md:text-xl text-presence/70"
            >
              <p className="hover:text-presence transition-colors">Hunger was survival.</p>
              <p className="hover:text-presence transition-colors">Pride was protection.</p>
              <p className="hover:text-presence transition-colors">Desire was connection.</p>
              <p className="hover:text-presence transition-colors">Rage was defense.</p>
              <p className="hover:text-presence transition-colors">Rest was repair.</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step 3: What are you feeding? */}
        <AnimatePresence>
          {step >= 3 && step < 5 && (
            <motion.h1
              initial={{ opacity: 0, filter: "blur(6px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 3.5 }}
              className="font-oracle italic text-4xl md:text-5xl text-desire mt-6 tracking-wide select-none"
            >
              What are you feeding?
            </motion.h1>
          )}
        </AnimatePresence>

        {/* Step 4: The Witness Engine Personalized Mirror */}
        <AnimatePresence>
          {step >= 4 && step < 5 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.12 }} // Near-invisible: 8% to 12% opacity
              exit={{ opacity: 0 }}
              transition={{ duration: 4 }}
              className="font-whisper text-[9px] md:text-[10px] tracking-[0.4em] text-presence uppercase mt-12 select-none"
            >
              WITNESS LOGS // YOU LINGERED LONGEST IN THE FREQUENCY OF:
              <br />
              <span className="text-desire block mt-2 text-xs tracking-[0.2em]">
                {getLingeredChamber()}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Step 5: Absolute final void hard lockout */}
      {step === 5 && (
        <div className="absolute inset-0 bg-obsidian-pure z-[9999] pointer-events-auto flex items-center justify-center">
          <span className="font-whisper text-[8px] tracking-[0.5em] text-presence/5 uppercase select-none">
            END OF TRANSMISSION // VII
          </span>
        </div>
      )}

    </section>
  );
};
export default Epilogue;
