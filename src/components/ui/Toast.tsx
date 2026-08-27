"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X } from "lucide-react";

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export function Toast({ message, onClose }: ToastProps) {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message) return null;

  return (
    <AnimatePresence>
      <div className="fixed bottom-6 right-6 z-50 pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0e1017]/90 backdrop-blur-xl border border-amber-400/30 text-white shadow-2xl"
        >
          <div className="p-1.5 rounded-lg bg-amber-400/10 text-amber-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-xs font-mono font-medium text-neutral-200">
            {message}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-neutral-400 hover:text-white transition ml-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
