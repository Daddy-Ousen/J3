"use client";

import React from "react";
import { JerseyConfig, KitPattern, KitFinish } from "@/types/jersey";
import { soundEffects } from "../ui/SoundEffects";
import { Type, Hash, Sparkles, Layers, ShieldCheck } from "lucide-react";

interface PersonalizeInputProps {
  config: JerseyConfig;
  onChange: (updates: Partial<JerseyConfig>) => void;
}

const NUMBER_PRESETS = ["7", "9", "10", "11", "94", "99"];

const PATTERNS: { id: KitPattern; label: string; desc: string }[] = [
  { id: "minimal", label: "Minimalist", desc: "Clean flank contrast" },
  { id: "speedlines", label: "Speedlines", desc: "Aerodynamic chevron" },
  { id: "sash", label: "Heritage Sash", desc: "Classic diagonal sash" },
  { id: "jacquard", label: "Jacquard Weave", desc: "Hexagonal matrix" },
  { id: "monogram", label: "Monogram", desc: "Atelier geometric lattice" },
];

const FINISHES: { id: KitFinish; label: string; desc: string }[] = [
  { id: "matte", label: "Tactical Matte", desc: "Soft diffuse light absorption" },
  { id: "satin-sheen", label: "Matchday Sheen", desc: "Aerodynamic specular highlights" },
  { id: "honeycomb-mesh", label: "Jacquard Mesh", desc: "High breathability technical knit" },
];

export function PersonalizeInput({ config, onChange }: PersonalizeInputProps) {
  return (
    <div className="space-y-4">
      {/* Name and Number Row */}
      <div className="grid grid-cols-3 gap-3">
        
        {/* Name Input */}
        <div className="col-span-2 space-y-1.5">
          <label className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
            <Type className="w-3.5 h-3.5 text-amber-400" />
            Squad Name
          </label>
          <input
            type="text"
            maxLength={14}
            value={config.playerName}
            onChange={(e) => {
              onChange({ playerName: e.target.value.toUpperCase() });
            }}
            placeholder="VALIANT"
            className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/15 text-white font-mono text-sm uppercase tracking-wider focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition"
          />
        </div>

        {/* Number Input */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
            <Hash className="w-3.5 h-3.5 text-amber-400" />
            Number
          </label>
          <input
            type="text"
            maxLength={2}
            value={config.playerNumber}
            onChange={(e) => {
              const val = e.target.value.replace(/[^0-9]/g, "");
              onChange({ playerNumber: val });
            }}
            placeholder="94"
            className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/15 text-white font-mono text-sm text-center font-bold tracking-widest focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition"
          />
        </div>
      </div>

      {/* Quick Number Presets */}
      <div className="flex items-center gap-1.5">
        <span className="text-[10px] font-mono text-neutral-500 mr-1">PRESETS:</span>
        {NUMBER_PRESETS.map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => {
              soundEffects.playClick(620);
              onChange({ playerNumber: num });
            }}
            className={`px-2 py-0.5 rounded text-xs font-mono transition ${
              config.playerNumber === num
                ? "bg-amber-400 text-black font-bold"
                : "bg-white/5 hover:bg-white/10 text-neutral-300 border border-white/5"
            }`}
          >
            #{num}
          </button>
        ))}
      </div>

      {/* Chest Slogan / Motto */}
      <div className="space-y-1.5">
        <label className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Chest Sponsor / Motto
          </span>
          <span className="text-[10px] text-neutral-500 font-mono">OPTIONAL</span>
        </label>
        <input
          type="text"
          maxLength={24}
          value={config.slogan}
          onChange={(e) => {
            onChange({ slogan: e.target.value.toUpperCase() });
          }}
          placeholder="BELIEF OVER EVERYTHING"
          className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/15 text-white font-mono text-xs uppercase tracking-wider focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition"
        />
      </div>

      {/* Pattern Selector */}
      <div className="space-y-2">
        <label className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          Knit Pattern & Weave
        </label>
        <div className="grid grid-cols-2 gap-2">
          {PATTERNS.map((p) => {
            const isSelected = config.pattern === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  soundEffects.playClick(500);
                  onChange({ pattern: p.id });
                }}
                className={`p-2 rounded-lg text-left transition border ${
                  isSelected
                    ? "bg-amber-400/15 border-amber-400 text-white"
                    : "bg-white/5 hover:bg-white/10 border-white/5 text-neutral-400 hover:text-white"
                }`}
              >
                <div className="text-xs font-semibold">{p.label}</div>
                <div className="text-[10px] text-neutral-400 truncate">{p.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Crest & Metal Finish */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <div className="space-y-1.5">
          <label className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-amber-400" />
            Crest Metal
          </label>
          <div className="flex gap-1.5">
            {(["gold", "chrome", "matte-black"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  soundEffects.playClick(680);
                  onChange({ badgeMetal: m });
                }}
                className={`flex-1 py-1 text-[10px] font-mono uppercase rounded transition border ${
                  config.badgeMetal === m
                    ? "bg-white/20 border-amber-400 text-white font-bold"
                    : "bg-black/40 border-white/5 text-neutral-400"
                }`}
              >
                {m.split("-")[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono uppercase tracking-wider text-neutral-400">
            Fabric Sheen
          </label>
          <select
            value={config.finish}
            onChange={(e) => {
              soundEffects.playClick(440);
              onChange({ finish: e.target.value as KitFinish });
            }}
            className="w-full py-1.5 px-2 rounded bg-black/60 border border-white/15 text-neutral-200 text-xs font-mono focus:outline-none focus:border-amber-400"
          >
            {FINISHES.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
      </div>

    </div>
  );
}
