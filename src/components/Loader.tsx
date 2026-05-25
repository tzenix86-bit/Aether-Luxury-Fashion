import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Terminal, ShieldAlert, Cpu, Check, Lock, Globe } from 'lucide-react';
import { playMechanicalTick, playHeavyClick, playGlideWhoosh } from '../utils/audio';

interface LoaderProps {
  onComplete: () => void;
}

const SYSTEM_LOGS = [
  'INITIALIZING AÉTHER SYSTEM ENGINE',
  'ESTABLISHING SECURE TERRESTRIAL TUNNELS',
  'SYNCHRONIZING MILAN - TOKYO LEDGER BASES',
  'AUDITING COMMISSIONS REPOS AW26-27',
  'METALLURGY: JAPANESE TITANIUM ALIGNED',
  'ESSENCES: BOTANICAL RE-FLOW CALIBRATED',
  'SECURITY PROTOCOLS: TLS_V1.3 LOCK ON',
  'AÉTHER STORE REVEAL PREPARED'
];

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [activeLogIdx, setActiveLogIdx] = useState(0);
  const [isDone, setIsDone] = useState(false);

  // Progress Counter logic with cinematic variable timing
  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      // Non-linear increase for cinematic organic feel
      const jump = Math.floor(Math.random() * 8) + 3;
      current = Math.min(current + jump, 100);
      setProgress(current);
      
      // Play a quick subtle mechanical tick for every increase to reinforce precision craftsmanship
      playMechanicalTick();

      // Cycle system logs proportional to progress
      const logIdx = Math.min(
        Math.floor((current / 100) * SYSTEM_LOGS.length),
        SYSTEM_LOGS.length - 1
      );
      setActiveLogIdx(logIdx);

      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          playGlideWhoosh();
          setIsDone(true);
          setTimeout(() => {
            onComplete();
          }, 800); // Wait for fade-out animate transition
        }, 800);
      }
    }, 70 + Math.random() * 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            y: -100,
            scale: 0.98,
            transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] } 
          }}
          className="fixed inset-0 bg-[#040405] z-[9999] flex flex-col justify-between p-6 sm:p-12 overflow-hidden selection:bg-transparent"
          id="luxury-loader"
        >
          {/* Aesthetic micro-grid overlay mapping luxury design canvas */}
          <div className="absolute inset-0 opacity-[0.015] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
          
          {/* Top HUD Display Info */}
          <div className="flex justify-between items-start font-mono text-[9px] text-stone-550 select-none z-10">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9d8d75] animate-ping" />
              <span>AÉTHER WORKSPACE // RUNTIME BOOT</span>
            </div>
            <div className="text-right">
              <span>SYSTEM STATUS: MOUNTING SHIELDS</span>
            </div>
          </div>

          {/* Central High-Contrast Editorial Display Container */}
          <div className="relative flex flex-col items-center justify-center my-auto z-10 text-center">
            
            {/* Fine rotating focal ring */}
            <div className="absolute w-[240px] sm:w-[320px] aspect-square rounded-full border border-stone-900 border-t-[#9d8d75]/40 animate-spin pointer-events-none" style={{ animationDuration: '4s' }} />
            <div className="absolute w-[260px] sm:w-[350px] aspect-square rounded-full border border-dashed border-stone-850/40 animate-spin pointer-events-none" style={{ animationDuration: '10s', animationDirection: 'reverse' }} />

            {/* Glowing spotlight inside circle */}
            <div className="absolute w-44 h-44 rounded-full bg-[#9d8d75]/4 blur-xl pointer-events-none" />

            {/* Dynamic Numeric Progress indicator */}
            <div className="relative select-none mb-4">
              <motion.span 
                key={progress}
                initial={{ opacity: 0.8, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-sans text-7xl sm:text-[140px] font-thin text-stone-100 tracking-tighter leading-none block"
              >
                {progress < 10 ? `0${progress}` : progress}
                <span className="text-xs font-mono font-medium text-[#9d8d75] tracking-widest uppercase ml-1">%</span>
              </motion.span>
            </div>

            {/* Subtitle brand naming */}
            <div className="flex items-center gap-2.5 mb-1 bg-[#090a0c] border border-stone-850/60 px-4 py-1.5 rounded-full shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
              <span className="font-sans text-xs tracking-[0.55em] text-stone-300 uppercase font-light pl-0.5">AÉTHER</span>
            </div>

            <p className="font-mono text-[8px] text-[#9d8d75] tracking-[0.25em] uppercase select-none">
              PERMANENT PHYSICAL STUDIO ACCESS
            </p>

          </div>

          {/* Bottom Diagnostics HUD Logs */}
          <div className="max-w-xl mx-auto w-full z-10 text-center font-mono space-y-4">
            
            {/* Active system telemetry log readout */}
            <div className="h-4 overflow-hidden relative select-none">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeLogIdx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="text-[9.5px] text-stone-400 tracking-widest uppercase font-semibold"
                >
                  &raquo; {SYSTEM_LOGS[activeLogIdx]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Diagnostic system parameters grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-stone-900/60 text-[8.5px] text-stone-605 select-none text-left">
              <div>
                <span className="text-[#a4a4ab] block font-bold mb-0.5">METRIC LOG:</span>
                <span className="text-stone-500">AE_AW26_SEC</span>
              </div>
              <div>
                <span className="text-[#a4a4ab] block font-bold mb-0.5">SECURITY LEVEL:</span>
                <span className="text-teal-400">MIL-STD-4096</span>
              </div>
              <div>
                <span className="text-[#a4a4ab] block font-bold mb-0.5">SERVER DEPLOY:</span>
                <span className="text-stone-500">CLOUD_POD_RUNS</span>
              </div>
              <div className="text-right sm:text-left">
                <span className="text-[#a4a4ab] block font-bold mb-0.5">STATUS CODE:</span>
                <span className="text-stone-500">{progress === 100 ? 'ALIGNED_READY' : 'ALIGNED_LOADING'}</span>
              </div>
            </div>

          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
