"use client";

import React, { useState } from "react";
import { ProductItem } from "@/types/jersey";
import { soundEffects } from "./SoundEffects";
import {
  X,
  Check,
  Shield,
  Layers,
  Sparkles,
  ShoppingBag,
  Info,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onCustomizeIn3D: (product: ProductItem) => void;
}

export function ProductModal({
  product,
  onClose,
  onCustomizeIn3D,
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState("L");
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
        
        {/* Backdrop click */}
        <div className="absolute inset-0" onClick={onClose} />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-2xl rounded-3xl glass-panel p-6 sm:p-8 border border-white/15 shadow-2xl overflow-hidden z-10 max-h-[90vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition z-20"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            
            {/* Visual Preview / Silhouette */}
            <div className="relative w-full h-64 sm:h-80 rounded-2xl bg-gradient-to-b from-white/5 to-black/80 border border-white/10 flex flex-col items-center justify-center p-6 overflow-hidden">
              <div
                className="absolute w-48 h-48 rounded-full blur-3xl opacity-20"
                style={{ backgroundColor: product.colorways[selectedColorIdx]?.hex || "#fbbf24" }}
              />

              {/* Athletic Silhouette Graphics */}
              <div className="relative z-10 flex flex-col items-center text-center space-y-3">
                <div
                  className="w-24 h-28 rounded-2xl border-2 flex flex-col items-center justify-center shadow-2xl"
                  style={{
                    backgroundColor: product.colorways[selectedColorIdx]?.hex || "#111827",
                    borderColor: "#fbbf24",
                  }}
                >
                  <Shield className="w-8 h-8 text-amber-400" />
                  <span className="text-[10px] font-mono font-bold text-white mt-1">
                    {product.edition}
                  </span>
                </div>

                <div className="px-3 py-1 rounded-full bg-black/60 border border-white/10 text-[10px] font-mono text-neutral-300">
                  LIMITED DROP // {product.limitedCount} PIECES
                </div>
              </div>
            </div>

            {/* Product Details & Specs */}
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/20">
                  {product.category}
                </span>
                <h3 className="text-xl font-bold text-white font-athletic mt-1.5">
                  {product.title}
                </h3>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-lg font-bold text-white font-mono">{product.price}</span>
                  <span className="text-xs text-neutral-400 font-mono">USD // TAX INCL.</span>
                </div>
              </div>

              <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                {product.fabricStory}
              </p>

              {/* Colorway Switcher */}
              <div className="space-y-1.5">
                <span className="text-xs font-mono text-neutral-400">
                  Colorway: <strong className="text-white">{product.colorways[selectedColorIdx]?.name}</strong>
                </span>
                <div className="flex gap-2">
                  {product.colorways.map((cw, idx) => (
                    <button
                      key={cw.name}
                      onClick={() => {
                        soundEffects.playClick(500);
                        setSelectedColorIdx(idx);
                      }}
                      className={`w-7 h-7 rounded-full border-2 transition ${
                        selectedColorIdx === idx ? "border-amber-400 scale-110 shadow-md" : "border-white/20"
                      }`}
                      style={{ backgroundColor: cw.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-1.5">
                <span className="text-xs font-mono text-neutral-400">Select Sizing (Match Cut)</span>
                <div className="grid grid-cols-5 gap-1.5">
                  {["S", "M", "L", "XL", "2XL"].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => {
                        soundEffects.playClick(600);
                        setSelectedSize(sz);
                      }}
                      className={`py-1.5 rounded-lg text-xs font-mono font-bold transition border ${
                        selectedSize === sz
                          ? "bg-amber-400 text-black border-amber-400"
                          : "bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Technical Spec Bullets */}
              <div className="pt-2 border-t border-white/10 space-y-1.5">
                <span className="text-[11px] font-mono text-neutral-400 block flex items-center gap-1">
                  <Info className="w-3 h-3 text-amber-400" />
                  Engineering Highlights
                </span>
                <ul className="text-[11px] font-mono text-neutral-300 space-y-1">
                  {product.specs.map((spec, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-amber-400" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEffects.playVaultSuccess();
                    onCustomizeIn3D(product);
                    onClose();
                  }}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 text-black font-athletic font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-95 shadow-md shadow-amber-500/20 transition"
                >
                  <Sparkles className="w-4 h-4 text-black" />
                  Customize this Base in 3D Studio
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEffects.playClick(440);
                    alert("Prototype Demonstration: Order reservation saved to mock session.");
                  }}
                  className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs flex items-center justify-center gap-2 transition"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Reserve Prototype (${product.price.replace(/[^0-9]/g, "")})
                </button>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
