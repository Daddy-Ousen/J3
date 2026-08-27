"use client";

import React, { useState } from "react";
import { soundEffects } from "../ui/SoundEffects";
import {
  Wind,
  ShieldCheck,
  Zap,
  Layers,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

interface AnatomyPoint {
  id: string;
  title: string;
  category: string;
  coords: { x: string; y: string };
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  techSpec: string;
}

const ANATOMY_POINTS: AnatomyPoint[] = [
  {
    id: "crest",
    title: "3D Silicone Heat-Bonded Crest",
    category: "EMBLEM CRAFTSMANSHIP",
    coords: { x: "36%", y: "28%" },
    icon: ShieldCheck,
    summary:
      "Engineered with 1.2mm multi-layer high-density flexible silicone that will never crack, peel, or irritate skin during 90 minutes of contact.",
    techSpec: "Tear strength >45N // 0-friction heat bonding",
  },
  {
    id: "collar",
    title: "Sonic-Welded Memory Collar",
    category: "COLLAR ERGONOMICS",
    coords: { x: "50%", y: "16%" },
    icon: Layers,
    summary:
      "Ergonomic collar ribbing with internal gold-foil contrast tape prevents friction burns around the neck during high-velocity accelerations.",
    techSpec: "Seamless ultrasonic tape // Zero-abrasion thread",
  },
  {
    id: "ventilation",
    title: "Jacquard Micro-Vent Ventilation",
    category: "THERMAL REGULATION",
    coords: { x: "65%", y: "45%" },
    icon: Wind,
    summary:
      "Body-mapped jacquard knitting creates directional air channels across the lateral flank, exhausting body heat 40% faster than standard polyester.",
    techSpec: "138 GSM breathability matrix // 2.4x airflow boost",
  },
  {
    id: "hem",
    title: "Laser-Cut Aerodynamic Hem",
    category: "MATCHDAY RETENTION",
    coords: { x: "50%", y: "82%" },
    icon: Zap,
    summary:
      "Bonded silicon grip line along the interior rear hem prevents jersey ride-up when making diving headers or full-extension sliding challenges.",
    techSpec: "Micro-dot grip elastomer // Hand-numbered serial badge",
  },
];

export function FabricAnatomySection() {
  const [activePoint, setActivePoint] = useState<AnatomyPoint>(ANATOMY_POINTS[0]);

  return (
    <section
      id="anatomy"
      className="relative w-full py-24 bg-[#090a0e] border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-6 bg-amber-400 rounded-full" />
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-400">
              ENGINEERING // ARCHITECTURE
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white font-athletic uppercase tracking-tight">
            ANATOMY OF MATCHDAY <span className="text-amber-400">ARMOR</span>
          </h2>

          <p className="text-xs sm:text-sm text-neutral-400 font-mono">
            Every millimeter is calculated for aerodynamic velocity and emotional durability. Click the nodes to inspect individual engineering zones.
          </p>
        </div>

        {/* Interactive Schematic Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Interactive Hotspot Diagram */}
          <div className="lg:col-span-7 relative h-[440px] sm:h-[500px] rounded-3xl glass-panel border border-white/10 flex items-center justify-center p-6 overflow-hidden">
            
            {/* Tech grid & coordinates overlay */}
            <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none" />
            <div className="absolute top-4 left-4 text-[9px] font-mono text-neutral-500">
              SCHEMA // ATHLETIC BODY-MAP V4.2
            </div>

            {/* Jersey Wireframe Silhouette Graphic */}
            <div className="relative w-72 h-96 flex items-center justify-center">
              <svg viewBox="0 0 300 380" className="w-full h-full opacity-60">
                <path
                  d="M 80 40 Q 150 70 220 40 L 240 100 L 225 350 Q 150 360 75 350 L 60 100 Z"
                  fill="#131722"
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M 60 50 L 10 120 L 45 145 L 85 105 Z"
                  fill="#0e111a"
                  stroke="#38bdf8"
                  strokeWidth="1"
                />
                <path
                  d="M 240 50 L 290 120 L 255 145 L 215 105 Z"
                  fill="#0e111a"
                  stroke="#38bdf8"
                  strokeWidth="1"
                />
              </svg>

              {/* Interactive Hotspot Nodes */}
              {ANATOMY_POINTS.map((pt) => {
                const isSelected = activePoint.id === pt.id;
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => {
                      soundEffects.playClick(640);
                      setActivePoint(pt);
                    }}
                    style={{ left: pt.coords.x, top: pt.coords.y }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group"
                  >
                    <div className="relative flex items-center justify-center">
                      <span
                        className={`absolute w-8 h-8 rounded-full animate-ping opacity-75 ${
                          isSelected ? "bg-amber-400" : "bg-cyan-400"
                        }`}
                      />
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shadow-lg transition-transform ${
                          isSelected
                            ? "bg-amber-400 border-white scale-125"
                            : "bg-[#07080b] border-cyan-400 group-hover:scale-110"
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-white" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom active tag indicator */}
            <div className="absolute bottom-4 right-4 text-[10px] font-mono text-amber-400 px-3 py-1 rounded-full bg-black/60 border border-amber-400/30">
              ACTIVE NODE // {activePoint.category}
            </div>
          </div>

          {/* Right: Detailed Deep-Dive Card */}
          <div className="lg:col-span-5 space-y-4">
            {ANATOMY_POINTS.map((pt) => {
              const isSelected = activePoint.id === pt.id;
              const Icon = pt.icon;
              return (
                <div
                  key={pt.id}
                  onClick={() => {
                    soundEffects.playClick(580);
                    setActivePoint(pt);
                  }}
                  className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border ${
                    isSelected
                      ? "glass-panel border-amber-400/50 shadow-xl ring-1 ring-amber-400/30 scale-[1.02]"
                      : "bg-white/[0.02] hover:bg-white/[0.05] border-white/5 text-neutral-400"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`p-2.5 rounded-xl border transition ${
                        isSelected
                          ? "bg-amber-400/20 border-amber-400/40 text-amber-400"
                          : "bg-white/5 border-white/10 text-neutral-500"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase text-amber-400/80">
                          {pt.category}
                        </span>
                        {isSelected && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                        )}
                      </div>

                      <h4 className="text-sm font-bold text-white font-athletic uppercase">
                        {pt.title}
                      </h4>

                      <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                        {pt.summary}
                      </p>

                      {isSelected && (
                        <div className="mt-2 pt-2 border-t border-white/10 text-[10px] font-mono text-cyan-300">
                          SPEC: {pt.techSpec}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
