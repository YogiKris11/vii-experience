"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { sound } from '@/lib/sound';

interface WitnessContextType {
  started: boolean;
  activeChamber: number; // 0 = Prologue, 1-7 = Chambers, 8 = Epilogue
  dwellTimes: Record<number, number>;
  frequencies: Record<number, number>; // 0 to 100 level of each chamber
  cursorSpeed: number;
  isMuted: boolean;
  witnessLogs: Record<string, any>;
  
  // Controls
  startExperience: () => void;
  setActiveChamber: (num: number) => void;
  incrementFrequency: (chamber: number, amount: number) => void;
  recordInteraction: (key: string, data: any) => void;
  getLingeredChamber: () => string;
  setMutedState: (mute: boolean) => void;
}

const WitnessContext = createContext<WitnessContextType | undefined>(undefined);

export const WitnessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [started, setStarted] = useState(false);
  const [activeChamber, _setActiveChamber] = useState(0);
  const [dwellTimes, setDwellTimes] = useState<Record<number, number>>({
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0
  });
  const [frequencies, setFrequencies] = useState<Record<number, number>>({
    1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1
  });
  const [cursorSpeed, setCursorSpeed] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [witnessLogs, setWitnessLogs] = useState<Record<string, any>>({});

  const activeChamberRef = useRef(0);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const lastMouseTime = useRef(Date.now());

  // Wrap setActiveChamber to update local ref and notify sound engine
  const setActiveChamber = (num: number) => {
    activeChamberRef.current = num;
    _setActiveChamber(num);
    
    // Sync sound engine
    if (num >= 1 && num <= 7) {
      sound.setChamber(num);
    } else if (num === 8) {
      sound.setSilence(true, 4); // Silent climax
    }
  };

  const startExperience = () => {
    setStarted(true);
    sound.init();
    sound.setSilence(false, 2);
    setActiveChamber(1); // Begin Chamber I
  };

  const setMutedState = (mute: boolean) => {
    setIsMuted(mute);
    sound.setSilence(mute, 0.2);
  };

  // Record custom logs (e.g. clicks, avoids)
  const recordInteraction = (key: string, data: any) => {
    setWitnessLogs(prev => ({
      ...prev,
      [key]: data
    }));
  };

  const incrementFrequency = (chamber: number, amount: number) => {
    setFrequencies(prev => {
      const currentVal = prev[chamber] || 1;
      const newVal = Math.min(100, currentVal + amount);
      
      // Update sound distortion/amplitude
      if (activeChamberRef.current === chamber) {
        sound.setFrequency(newVal);
      }

      return {
        ...prev,
        [chamber]: newVal
      };
    });
  };

  // Track cursor velocity globally
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      const dt = now - lastMouseTime.current;
      if (dt > 10) {
        const dx = e.clientX - lastMousePos.current.x;
        const dy = e.clientY - lastMousePos.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        // speed in pixels per ms, scaled
        const speed = Math.round((dist / dt) * 100);
        setCursorSpeed(speed);
        
        // Feed speed to sound engine
        sound.updateVelocity(speed);

        lastMousePos.current = { x: e.clientX, y: e.clientY };
        lastMouseTime.current = now;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Track dwell time of active chamber (runs every 1s)
  useEffect(() => {
    if (!started || activeChamberRef.current < 1 || activeChamberRef.current > 7) return;

    const interval = setInterval(() => {
      const chamber = activeChamberRef.current;
      setDwellTimes(prev => ({
        ...prev,
        [chamber]: (prev[chamber] || 0) + 1
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, [started, activeChamber]);

  // Compute the chamber where user spent the longest
  const getLingeredChamber = (): string => {
    let maxTime = -1;
    let lingeredId = 1;
    
    Object.entries(dwellTimes).forEach(([id, time]) => {
      if (time > maxTime) {
        maxTime = time;
        lingeredId = parseInt(id);
      }
    });

    const chamberNames: Record<number, string> = {
      1: "IDENTITY (Narcissistic Reflection)",
      2: "CONSUMPTION (Infinite Acquisition)",
      3: "STIMULATION (Intimacy & Suffocation)",
      4: "COMPARISON (Social Adjacency)",
      5: "OVERLOAD (Digital Saturation)",
      6: "REACTION (Power & Self-Destruction)",
      7: "ESCAPE (Avoidance & Empty Decay)"
    };

    return chamberNames[lingeredId] || "IDENTITY";
  };

  return (
    <WitnessContext.Provider value={{
      started,
      activeChamber,
      dwellTimes,
      frequencies,
      cursorSpeed,
      isMuted,
      witnessLogs,
      startExperience,
      setActiveChamber,
      incrementFrequency,
      recordInteraction,
      getLingeredChamber,
      setMutedState
    }}>
      {children}
    </WitnessContext.Provider>
  );
};

export const useWitness = () => {
  const context = useContext(WitnessContext);
  if (!context) {
    throw new Error('useWitness must be used within a WitnessProvider');
  }
  return context;
};
