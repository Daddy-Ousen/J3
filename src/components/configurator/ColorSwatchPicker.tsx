"use client";

import React from "react";
import { Colorway } from "@/types/jersey";
import { soundEffects } from "../ui/SoundEffects";
import { Check, Sparkles } from "lucide-react";

export const COLORWAYS: Colorway[] = [
  {
    id: "obsidian-gold",
    name: "Obsidian & Gold",
    subTitle: "Midnight Eclipse // Champions Edition",
    primary: "#0d0f14",
    secondary: "#1f242d",
    accent: "#fbbf24",
    badgeTone: "gold",
    description: "Deep carbon black infused with 24K championship gold highlights.",
    tag: "SIGNATURE",
  },
  {
    id: "cyber-volt",
    name: "Cyber Volt",
    subTitle: "Kinetic Velocity // Night Matchday",
    primary: "#111827",
    secondary: "#1f2937",
    accent: "#ccff00",
    badgeTone: "volt",
    description: "High-octane neon volt accents engineered for maximum visibility under floodlights.",
    tag: "NEW DROP",
  },
  {
    id: "bloodline-crimson",
    name: "Bloodline Crimson",
    subTitle: "The 94th Minute // Passion & Grit",
    primary: "#881337",
    secondary: "#4c0519",
    accent: "#f43f5e",
    badgeTone: "silver",
    description: "Rich arterial crimson embodying the relentless spirit of matchday comeback.",
    tag: "ICONIC",
  },
  {
    id: "alpine-frost",
    name: "Alpine Frost",
    subTitle: "Glacial White // Clean Slate",
    primary: "#e2e8f0",
    secondary: "#94a3b8",
    accent: "#06b6d4",
    badgeTone: "silver",
    description: "Matte frost white accented with glacial cyan and metallic chrome trims.",
    tag: "HERITAGE",
  },
  {
    id: "emerald-brass",
    name: "Verdant Emerald",
    subTitle: "Sanctuary Pitch // Forest & Brass",
    primary: "#064e3b",
    secondary: "#022c22",
    accent: "#f59e0b",
    badgeTone: "gold",
    description: "Deep sacred pitch emerald adorned with antique brushed brass accents.",
    tag: "LIMITED",
  },
];

interface ColorSwatchPickerProps {
  selectedColorway: Colorway;
  onSelectColorway: (colorway: Colorway) => void;
}

export function ColorSwatchPicker({
  selectedColorway,
  onSelectColorway,
}: ColorSwatchPickerProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Colorway Palette
        </span>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-amber-400">
          {selectedColorway.tag}
        </span>
      </div>

      {/* Color Swatch Circles */}
      <div className="grid grid-cols-5 gap-2.5">
        {COLORWAYS.map((c) => {
          const isSelected = selectedColorway.id === c.id;
          return (
            <button
              key={c.id}
              onClick={() => {
                soundEffects.playClick(580);
                onSelectColorway(c);
              }}
              title={`${c.name} - ${c.subTitle}`}
              className={`group relative flex flex-col items-center p-1.5 rounded-xl transition-all duration-200 ${
                isSelected
                  ? "bg-white/15 ring-2 ring-amber-400 ring-offset-2 ring-offset-[#07080b] scale-105"
                  : "bg-white/5 hover:bg-white/10 border border-white/5"
              }`}
            >
              {/* Dual-color swatch preview disk */}
              <div
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden shadow-inner flex relative items-center justify-center border border-white/20 transition-transform group-hover:scale-105"
                style={{ backgroundColor: c.primary }}
              >
                {/* Secondary accent split wedge */}
                <div
                  className="absolute bottom-0 right-0 w-4 h-4 rounded-tl-full border-t border-l border-white/30"
                  style={{ backgroundColor: c.accent }}
                />
                {isSelected && (
                  <Check className="w-3.5 h-3.5 text-white drop-shadow-md z-10" />
                )}
              </div>

              {/* Color name snippet */}
              <span className="text-[9px] font-mono text-neutral-400 mt-1.5 truncate max-w-full text-center group-hover:text-white">
                {c.name.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Colorway description card */}
      <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-xs text-neutral-300">
        <div className="font-semibold text-white flex items-center justify-between">
          <span>{selectedColorway.name}</span>
          <span className="font-mono text-[10px] text-neutral-400">{selectedColorway.primary}</span>
        </div>
        <p className="text-[11px] text-neutral-400 mt-0.5 leading-snug">
          {selectedColorway.description}
        </p>
      </div>
    </div>
  );
}
