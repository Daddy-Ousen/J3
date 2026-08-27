"use client";

import React from "react";
import { useProgress } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Shield } from "lucide-react";

interface StudioLoaderProps {
  onLoaded?: () => void;
}

/**
 * Luxury Studio Loading Screen
 * Driven by @react-three/drei's `useProgress` hook.
 * Shows high-end kinetic animation with progress percentage and atmospheric brand cues.
 */
export function StudioLoader({ onLoaded }: StudioLoaderProps) {
  const { active, progress, errors, item, loaded, total } = useProgress();

  React.useEffect(() => {
    if (progress === 100 && onLoaded) {
      const timer = setTimeout(() => {
        onLoaded();
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [progress, onLoaded]);

  if (!active && progress === 100) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#07080b]/95 backdrop-blur-xl pointer-events-auto"
      >
        {/* Subtle Background Glow */}
        <div className="absolute w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />

        {/* Center Loading Core */}
        <div className="relative flex flex-col items-center text-center p-8 max-w-sm">
          
          {/* Animated Brand Emblem */}
          <div className="relative mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
              className="w-24 h-24 rounded-full border border-amber-500/20 border-t-amber-400"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="absolute inset-2 rounded-full border border-dashed border-white/20 border-b-cyan-400"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Shield className="w-8 h-8 text-amber-400 animate-pulse" />
            </div>
          </div>

          {/* Typography */}
          <div className="space-y-2 mb-6">
            <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-amber-400/90 flex items-center justify-center gap-1.5">
              <Sparkles className="w-3 h-3 text-amber-400" />
              WEAVING ARMOR MATRIX
            </span>
            <h3 className="text-xl font-bold tracking-tight text-white font-athletic">
              VALIANT ATELIER 3D
            </h3>
            <p className="text-xs text-neutral-400 font-mono">
              Calibrating dynamic fabric shaders & studio lighting...
            </p>
          </div>

          {/* Numeric Percentage & Progress Bar */}
          <div className="w-full space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-neutral-500">STAGE // ASSETS</span>
              <span className="text-amber-400 font-bold">{Math.round(progress)}%</span>
            </div>
            
            <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden border border-white/5">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-500 via-amber-300 to-cyan-400 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${Math.max(8, progress)}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>

            <div className="flex justify-between text-[10px] text-neutral-500 font-mono pt-1">
              <span>DRAW BUDGET // OPTIMIZED</span>
              <span>ITEMS: {loaded}/{total || 1}</span>
            </div>
          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
