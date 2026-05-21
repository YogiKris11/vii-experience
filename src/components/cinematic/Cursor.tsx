"use client";

import React, { useEffect, useState, useRef } from 'react';
import { useWitness } from '@/hooks/useWitness';
import { motion, AnimatePresence } from 'framer-motion';

export const Cursor: React.FC = () => {
  return null;
  const { activeChamber, frequencies } = useWitness();
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hoverState, setHoverState] = useState<'neutral' | 'hover' | 'click'>('neutral');
  const [shattered, setShattered] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([]);
  const [mounted, setMounted] = useState(false);
  
  const cursorRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const trailPos = useRef({ x: -100, y: -100 });
  const activeChamberRef = useRef(activeChamber);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    activeChamberRef.current = activeChamber;
  }, [activeChamber]);

  // Current chamber's frequency level
  const activeFreq = frequencies[activeChamber] || 0;

  // Track mouse coordinates
  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseDown = () => setHoverState('click');
    const handleMouseUp = () => setHoverState('neutral');

    window.addEventListener('mousemove', updateMouse);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', updateMouse);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Set up hover listener for interactive elements
  useEffect(() => {
    const addHoverListeners = () => {
      const interactives = document.querySelectorAll('button, a, [data-interactive]');
      
      interactives.forEach(el => {
        el.addEventListener('mouseenter', () => setHoverState('hover'));
        el.addEventListener('mouseleave', () => setHoverState('neutral'));
      });
    };

    // Poll periodically to catch dynamic DOM mutations
    const interval = setInterval(addHoverListeners, 1000);
    return () => clearInterval(interval);
  }, [activeChamber]);

  // Handle smooth trailing (interpolation)
  useEffect(() => {
    let animId: number;
    const render = () => {
      // Linear interpolation: trail moves 15% towards target every frame, drops to 4% in Chamber 7 for visual sloth lag
      const ease = activeChamberRef.current === 7 ? 0.04 : 0.15;
      trailPos.current.x += (mousePos.current.x - trailPos.current.x) * ease;
      trailPos.current.y += (mousePos.current.y - trailPos.current.y) * ease;

      setPosition({ x: trailPos.current.x, y: trailPos.current.y });
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Handle Chamber collapse trigger: Cursor shatters!
  useEffect(() => {
    if (activeFreq >= 98 && !shattered) {
      setShattered(true);
      // Spawn 7 particles representing the shattered parts of the self
      const newParticles = Array.from({ length: 7 }).map((_, i) => {
        const angle = (i * 2 * Math.PI) / 7;
        const radius = 30 + Math.random() * 20;
        return {
          id: i,
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius,
        };
      });
      setParticles(newParticles);

      // Reassemble cursor after 3 seconds
      const timeout = setTimeout(() => {
        setShattered(false);
        setParticles([]);
      }, 3000);

      return () => clearTimeout(timeout);
    }
  }, [activeFreq, shattered]);

  // Determine styles and sizes based on state
  let cursorSize = 24;
  let cursorOpacity = 0.6;
  let cursorColor = "border-white";
  let cursorBg = "bg-transparent";

  if (hoverState === 'hover') {
    cursorSize = 48;
    cursorOpacity = 0.9;
    cursorColor = "border-desire";
  } else if (hoverState === 'click') {
    cursorSize = 12;
    cursorOpacity = 1.0;
    cursorColor = "border-presence";
    cursorBg = "bg-presence";
  }

  // Adjust cursor based on Chamber Frequencies
  if (activeFreq > 40 && activeFreq < 85) {
    // Warmth of Desire enters cursor
    cursorColor = "border-desire";
  } else if (activeFreq >= 85) {
    // Arterial Red Excess enters cursor
    cursorColor = "border-excess";
  }

  // Epilogue: Cursor fades away
  if (activeChamber === 8) {
    cursorOpacity = 0.2;
    cursorColor = "border-white";
  }

  // High-frequency tremor during excess states (> 70)
  const isTremoring = activeFreq > 70 && activeFreq < 98;
  const tremorStyle = isTremoring 
    ? {
        x: (Math.random() - 0.5) * 3,
        y: (Math.random() - 0.5) * 3,
      }
    : { x: 0, y: 0 };

  if (!mounted) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed pointer-events-none z-[99999] transition-opacity duration-500"
      style={{
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) translate(${tremorStyle.x}px, ${tremorStyle.y}px)`,
        opacity: cursorOpacity,
      }}
    >
      <AnimatePresence>
        {!shattered ? (
          <motion.div
            layout
            initial={{ scale: 0.8 }}
            animate={{
              width: cursorSize,
              height: cursorSize,
              scale: 1,
            }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className={`border rounded-full flex items-center justify-center transition-colors duration-500 ${cursorColor} ${cursorBg}`}
          >
            {/* Center dot in hovering state */}
            {hoverState === 'hover' && (
              <motion.div 
                initial={{ scale: 0 }} 
                animate={{ scale: 1 }} 
                className="w-1 h-1 bg-desire rounded-full" 
              />
            )}
          </motion.div>
        ) : (
          // Shattered particle cluster
          <div className="relative w-[1px] h-[1px]">
            {particles.map(p => (
              <motion.div
                key={p.id}
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{
                  x: p.x,
                  y: p.y,
                  opacity: 0,
                  scale: 0.3
                }}
                transition={{ duration: 2.8, ease: "easeOut" }}
                className="absolute w-2 h-2 rounded-full bg-excess border border-excess"
                style={{ transform: "translate(-50%, -50%)" }}
              />
            ))}
            {/* Central ghost nucleus */}
            <motion.div
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 0, opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute w-3 h-3 rounded-full border border-white"
              style={{ transform: "translate(-50%, -50%)" }}
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default Cursor;
