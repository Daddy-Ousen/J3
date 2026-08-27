"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { JerseyConfig, SavedJerseyVaultItem } from "@/types/jersey";
import { soundEffects } from "../ui/SoundEffects";
import {
  Shield,
  Sparkles,
  CheckCircle2,
  X,
  Share2,
  Download,
  ShoppingBag,
  Layers,
} from "lucide-react";

interface VaultDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  config: JerseyConfig;
  onSave: (item: SavedJerseyVaultItem) => void;
}

export function VaultDrawer({
  isOpen,
  onClose,
  config,
  onSave,
}: VaultDrawerProps) {
  const [selectedSize, setSelectedSize] = useState<string>("L");
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [serialNumber] = useState(
    () => `VAL-94-${Math.floor(1000 + Math.random() * 9000)}-PRO`
  );

  const handleSaveToVault = () => {
    soundEffects.playVaultSuccess();
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#fbbf24", "#ffffff", "#ccff00", "#e11d48"],
      });
    } catch {
      // ignore
    }

    const newItem: SavedJerseyVaultItem = {
      id: "vault-" + Date.now(),
      timestamp: Date.now(),
      config,
      previewName: `${config.playerName || "VALIANT"} #${config.playerNumber || "94"}`,
      serialNumber,
    };

    onSave(newItem);
    setSavedSuccess(true);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        
        {/* Modal Backdrop click */}
        <div className="absolute inset-0" onClick={onClose} />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-lg rounded-2xl glass-panel p-6 border border-amber-400/20 shadow-2xl overflow-hidden z-10"
        >
          {/* Top Decorative Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-amber-400/10 border border-amber-400/30 text-amber-400">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white font-athletic">
                  ATELIER PASSPORT & SPEC
                </h3>
                <p className="text-[11px] font-mono text-neutral-400">
                  SERIAL // {serialNumber}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Kit Spec Summary Card */}
          <div className="rounded-xl bg-black/60 border border-white/10 p-4 space-y-3 mb-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center font-bold text-xs shadow"
                  style={{
                    backgroundColor: config.colorway.primary,
                    color: config.colorway.accent,
                  }}
                >
                  {config.playerNumber || "94"}
                </div>
                <div>
                  <div className="text-sm font-bold text-white font-mono">
                    {config.playerName || "VALIANT"}
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    {config.colorway.name}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-400/10 text-amber-400 border border-amber-400/20">
                  {config.pattern}
                </span>
              </div>
            </div>

            {/* Spec Details Grid */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-[11px] font-mono">
              <div>
                <span className="text-neutral-500 block text-[9px]">FINISH</span>
                <span className="text-neutral-200">{config.finish}</span>
              </div>
              <div>
                <span className="text-neutral-500 block text-[9px]">BADGE METAL</span>
                <span className="text-neutral-200 uppercase">{config.badgeMetal}</span>
              </div>
              <div>
                <span className="text-neutral-500 block text-[9px]">MOTTO</span>
                <span className="text-neutral-200 truncate block">
                  {config.slogan || "BELIEF OVER EVERYTHING"}
                </span>
              </div>
            </div>
          </div>

          {/* Sizing Selector */}
          <div className="space-y-2 mb-6">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-neutral-400 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                Select Fit / Size
              </span>
              <span className="text-amber-400 cursor-pointer hover:underline text-[11px]">
                Size Guide
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {["S", "M", "L", "XL", "2XL"].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => {
                    soundEffects.playClick(600);
                    setSelectedSize(sz);
                  }}
                  className={`py-2 rounded-lg font-mono text-xs font-bold transition border ${
                    selectedSize === sz
                      ? "bg-amber-400 text-black border-amber-400 shadow-md"
                      : "bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5">
            {!savedSuccess ? (
              <button
                type="button"
                onClick={handleSaveToVault}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 text-black font-athletic font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-95 shadow-lg shadow-amber-500/20 transition active:scale-[0.99]"
              >
                <Sparkles className="w-4 h-4 text-black" />
                Save Design to Vault ({selectedSize})
              </button>
            ) : (
              <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                SAVED TO YOUR VAULT ARCHIVE
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEffects.playClick(440);
                  alert("Prototype Stub: Specification tech pack downloaded for tailoring.");
                }}
                className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 text-xs font-mono flex items-center justify-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5" />
                Export Spec
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEffects.playClick(440);
                  alert("Prototype Stub: Kit reserve order placed in demo mode!");
                }}
                className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 text-xs font-mono flex items-center justify-center gap-1.5 transition"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Pre-Order ($145)
              </button>
            </div>
          </div>

          <div className="mt-4 text-center">
            <span className="text-[10px] font-mono text-neutral-500">
              PROTOTYPE NOTICE // Stubs non-functional checkout and cart
            </span>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
