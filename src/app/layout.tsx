"use client";

import React, { useEffect, useState } from 'react';
import { WitnessProvider, useWitness } from '@/hooks/useWitness';
import { Cursor } from '@/components/cinematic/Cursor';
import { BackgroundMatrix } from '@/components/ui/BackgroundMatrix';
import { Volume2, VolumeX } from 'lucide-react';
import Lenis from 'lenis';
import '@/styles/globals.css';

const CHAMBER_INFO: Record<number, { title: string; tag: string }> = {
  0: { title: "THRESHOLD", tag: "WARMUP" },
  1: { title: "IDENTITY", tag: "PRIDE" },
  2: { title: "CONSUMPTION", tag: "GREED" },
  3: { title: "STIMULATION", tag: "LUST" },
  4: { title: "COMPARISON", tag: "ENVY" },
  5: { title: "OVERLOAD", tag: "GLUTTONY" },
  6: { title: "REACTION", tag: "WRATH" },
  7: { title: "ESCAPE", tag: "SLOTH" },
  8: { title: "EPILOGUE", tag: "CLIMAX" }
};

function MainLayoutContent({ children }: { children: React.ReactNode }) {
  const { isMuted, setMutedState, activeChamber, started, frequencies } = useWitness();
  const activeFreq = frequencies[activeChamber] || 0;
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [globalProgress, setGlobalProgress] = useState(0);

  // Set mounted state to bypass hydration errors
  useEffect(() => {
    setMounted(true);
  }, []);

  // Track mouse coordinates
  useEffect(() => {
    if (!mounted) return;
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mounted]);

  // Track global scroll progress
  useEffect(() => {
    if (!mounted) return;
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.floor((scrolled / maxScroll) * 100)) : 0;
      setGlobalProgress(pct);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mounted]);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    if (!mounted) return;

    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [mounted]);

  // Update dynamic CSS variables based on Chamber Frequencies
  useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;
    const grainOpacity = started 
      ? 0.03 + (activeFreq / 100) * 0.15 
      : 0.03;
    root.style.setProperty('--film-grain-opacity', grainOpacity.toString());

    if (activeFreq > 60) {
      const tremorVal = (Math.random() - 0.5) * (activeFreq / 10) + "px";
      root.style.setProperty('--grid-displacement', tremorVal);
    } else {
      root.style.setProperty('--grid-displacement', "0px");
    }
  }, [activeFreq, started, mounted]);

  const getCoordinateText = () => {
    if (activeFreq > 75) {
      const hexes = "0123456789ABCDEF";
      let randomHex = "";
      for (let i = 0; i < 6; i++) {
        randomHex += hexes[Math.floor(Math.random() * 16)];
      }
      return `ERR_BREACH // 0x${randomHex}`;
    }
    return `COORD // X: ${mousePos.x} Y: ${mousePos.y}`;
  };

  // Prevent rendering interactive overlays on SSR to keep hydration clean
  if (!mounted) {
    return <main className="relative z-10 w-full min-h-screen">{children}</main>;
  }

  return (
    <>
      {/* Cinematic overlays */}
      <div className="film-grain" />
      <BackgroundMatrix />
      <div className={`static-pulse ${activeFreq >= 90 ? 'active' : ''}`} />
      
      {/* Immersive invisible grid */}
      <div className="invisible-grid">
        <div /><div /><div /><div /><div /><div /><div /><div /><div /><div /><div /><div />
      </div>

      {/* Dynamic Cursor Spotlight Backdrop */}
      <div
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(212,175,55,0.012), transparent 70%)`
        }}
      />

      {/* Viewport Crosshair Ticks */}
      <div 
        className="fixed inset-0 pointer-events-none z-[9980] border transition-all duration-[1.4s] ease-in-out"
        style={{
          margin: activeFreq >= 95 ? '6vh' : '0vh',
          borderColor: activeFreq >= 95 ? 'rgba(212,175,55,0.06)' : 'rgba(229,229,229,0.02)'
        }}
      >
        {/* Corner tick top-left */}
        <span className="absolute top-4 left-4 w-3 h-3 border-t border-l border-presence/15" />
        {/* Corner tick top-right */}
        <span className="absolute top-4 right-4 w-3 h-3 border-t border-r border-presence/15" />
        {/* Corner tick bottom-left */}
        <span className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-presence/15" />
        {/* Corner tick bottom-right */}
        <span className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-presence/15" />
      </div>

      {/* Top Left Permanent Brand Signature Header */}
      <div className="fixed top-8 left-8 z-[9990] flex flex-col gap-1 select-none pointer-events-auto">
        <div className="flex items-center gap-3">
          <span className="font-architect text-[10px] tracking-[0.45em] uppercase font-light">
            <span className="text-presence/45">YOGESH&apos;S</span>
            <span className="text-presence font-semibold ml-1">ESSENCE</span>
          </span>
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-desire/30 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-desire/80"></span>
          </span>
        </div>
        {started && (
          <div className="flex items-center gap-2 font-whisper text-[7px] tracking-[0.25em] text-presence/35 uppercase">
            <span>SYS // ACTIVE</span>
            <span className="opacity-30">|</span>
            <span className="text-desire/70">LOC // {CHAMBER_INFO[activeChamber]?.title || "THRESHOLD"}</span>
          </div>
        )}
      </div>

      {/* Bottom Left Interactive TelemetryHUD */}
      {started && (
        <div className="fixed bottom-8 left-8 z-[9990] flex flex-col gap-1.5 select-none pointer-events-none">
          <div className={`font-whisper text-[8px] tracking-[0.3em] uppercase transition-colors duration-300 ${activeFreq > 75 ? 'text-red-500 font-bold animate-pulse' : 'text-presence/40'}`}>
            {getCoordinateText()}
          </div>
          <div className="flex items-center gap-3 font-whisper text-[7px] tracking-[0.25em] text-presence/25 uppercase">
            <span>WITNESS // ENGAGED</span>
            <span>|</span>
            <span className={activeFreq > 60 ? 'text-desire/80 font-medium animate-pulse' : ''}>TENSION // {activeFreq}%</span>
          </div>
        </div>
      )}

      {/* Bottom Right System MonitorHUD */}
      {started && (
        <div className="fixed bottom-8 right-8 z-[9990] flex flex-col items-end gap-1.5 select-none pointer-events-none">
          <div className="font-whisper text-[8px] tracking-[0.3em] text-presence/40 uppercase">
            PROGRESS // {globalProgress}%
          </div>
          <div className="flex items-center gap-3 font-whisper text-[7px] tracking-[0.25em] text-presence/25 uppercase">
            <span>INDEX // {CHAMBER_INFO[activeChamber]?.tag || "MONITORING"}</span>
            <span>|</span>
            <span>OSC_NET // ONLINE</span>
          </div>
        </div>
      )}

      {/* Minimalist interactive audio controller in corner */}
      {started && (
        <div className="fixed top-8 right-8 z-[9990] flex items-center gap-3">
          <span className="font-whisper text-[9px] tracking-[0.2em] opacity-40 uppercase">
            {isMuted ? "Audio: Offline" : "Audio: Online"}
          </span>
          <button
            onClick={() => setMutedState(!isMuted)}
            className="p-2 border border-presence/10 rounded-full hover:border-desire/50 hover:text-desire transition-colors glass-container text-presence/60 cursor-none flex items-center justify-center"
            aria-label="Toggle Soundscape"
            data-interactive
          >
            {isMuted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3 animate-pulse" />}
          </button>
        </div>
      )}

      {/* Signature Interactive Cursor */}
      <Cursor />

      {/* Core application */}
      <main className="relative z-10 w-full min-h-screen">
        {children}
      </main>
    </>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-obsidian select-none">
      <head>
        <title>VII</title>
        <meta name="description" content="Every human drive is a precision instrument operating in an environment it was never designed for. VII treats human desire as an architectural flaw." />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='4' fill='%23000000'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-family='Cinzel, Georgia, serif' font-weight='bold' font-size='13' fill='%23d4af37' letter-spacing='0.5'%3EVII%3C/text%3E%3C/svg%3E" />
      </head>
      <body className="bg-obsidian text-presence overflow-x-hidden font-architect antialiased relative min-h-screen">
        <WitnessProvider>
          <MainLayoutContent>{children}</MainLayoutContent>
        </WitnessProvider>
      </body>
    </html>
  );
}
