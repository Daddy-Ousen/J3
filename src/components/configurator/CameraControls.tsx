"use client";

import React from "react";
import { CameraViewPreset } from "@/types/jersey";
import { soundEffects } from "../ui/SoundEffects";
import { RotateCw, Eye, Shirt, Sparkles, Compass } from "lucide-react";

interface CameraControlsProps {
  currentPreset: CameraViewPreset;
  onSelectPreset: (preset: CameraViewPreset) => void;
  autoRotate: boolean;
  onToggleAutoRotate: () => void;
}

const PRESETS: { id: CameraViewPreset; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "front", label: "Front Chest", icon: Shirt },
  { id: "back", label: "Back Name", icon: Eye },
  { id: "collar", label: "Crest Macro", icon: Sparkles },
  { id: "iso", label: "3D Orbit", icon: Compass },
];

export function CameraControls({
  currentPreset,
  onSelectPreset,
  autoRotate,
  onToggleAutoRotate,
}: CameraControlsProps) {
  return (
    <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/50 border border-white/10 backdrop-blur-md">
      {/* Preset View Buttons */}
      {PRESETS.map((p) => {
        const isSelected = currentPreset === p.id;
        const Icon = p.icon;
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              soundEffects.playTick(720);
              onSelectPreset(p.id);
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono transition ${
              isSelected
                ? "bg-amber-400 text-black font-semibold shadow-sm"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{p.label}</span>
          </button>
        );
      })}

      <div className="h-4 w-px bg-white/10 mx-0.5" />

      {/* Auto Rotate Toggle */}
      <button
        type="button"
        onClick={() => {
          soundEffects.playTick(autoRotate ? 400 : 800);
          onToggleAutoRotate();
        }}
        title={autoRotate ? "Pause Auto-Rotation" : "Enable Auto-Rotation"}
        className={`flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-mono transition ${
          autoRotate
            ? "bg-white/15 text-amber-400 border border-amber-400/30"
            : "text-neutral-500 hover:text-white hover:bg-white/5"
        }`}
      >
        <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? "animate-spin" : ""}`} />
        <span className="text-[10px] hidden md:inline">AUTO</span>
      </button>
    </div>
  );
}
