"use client";

import React, { useState } from "react";
import { JerseyConfig } from "@/types/jersey";
import { soundEffects } from "../ui/SoundEffects";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
  Box,
  Eye,
  Shirt,
  Layers,
} from "lucide-react";

interface MobileJerseyViewerProps {
  config: JerseyConfig;
  onEnable3D?: () => void;
}

type AngleShot = "front" | "back" | "angle" | "detail";

export function MobileJerseyViewer({
  config,
  onEnable3D,
}: MobileJerseyViewerProps) {
  const [currentAngle, setCurrentAngle] = useState<AngleShot>("front");

  const angles: { id: AngleShot; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "front", label: "Front", icon: Shirt },
    { id: "back", label: "Back", icon: Eye },
    { id: "angle", label: "Profile", icon: Layers },
    { id: "detail", label: "Detail", icon: Sparkles },
  ];

  const handleNext = () => {
    soundEffects.playClick(440);
    const idx = angles.findIndex((a) => a.id === currentAngle);
    const nextIdx = (idx + 1) % angles.length;
    setCurrentAngle(angles[nextIdx].id);
  };

  const handlePrev = () => {
    soundEffects.playClick(440);
    const idx = angles.findIndex((a) => a.id === currentAngle);
    const prevIdx = (idx - 1 + angles.length) % angles.length;
    setCurrentAngle(angles[prevIdx].id);
  };

  const { colorway, playerName, playerNumber, slogan, pattern, badgeMetal } = config;

  return (
    <div className="relative w-full h-[460px] sm:h-[520px] flex flex-col items-center justify-between p-4 bg-gradient-to-b from-[#0e1017] to-[#07080b] rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
      
      {/* Top Banner: Low-Power High-Performance Mode Notice */}
      <div className="w-full flex items-center justify-between z-10">
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono">
          <Zap className="w-3 h-3" />
          <span>PERFORMANCE 2D MODE ACTIVE</span>
        </div>

        {onEnable3D && (
          <button
            type="button"
            onClick={() => {
              soundEffects.playTick(800);
              onEnable3D();
            }}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/40 text-amber-400 text-[10px] font-mono transition"
          >
            <Box className="w-3 h-3" />
            <span>Launch 3D</span>
          </button>
        )}
      </div>

      {/* Main Dynamic High-Performance SVG Jersey Viewport */}
      <div className="relative w-full flex-1 flex items-center justify-center select-none my-2">
        
        {/* Ambient Glow behind the jersey */}
        <div
          className="absolute w-64 h-64 rounded-full blur-3xl opacity-30 transition-colors duration-500"
          style={{ backgroundColor: colorway.accent }}
        />

        {/* ---------------- FRONT VIEW ---------------- */}
        {currentAngle === "front" && (
          <div className="relative w-64 h-80 flex flex-col items-center justify-center transition-all duration-300 scale-100">
            {/* SVG Jersey Silhouette with Live Dynamic Colorways */}
            <svg
              viewBox="0 0 300 380"
              className="w-full h-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
            >
              {/* Defs for gradients & patterns */}
              <defs>
                <linearGradient id="fabricShade" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#000000" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="goldMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
              </defs>

              {/* Sleeves */}
              <path
                d="M 60 50 L 10 120 L 45 145 L 85 105 Z"
                fill={colorway.secondary}
              />
              <path
                d="M 240 50 L 290 120 L 255 145 L 215 105 Z"
                fill={colorway.secondary}
              />

              {/* Sleeve Cuffs */}
              <polygon points="10,120 45,145 38,152 3,127" fill={colorway.accent} />
              <polygon points="290,120 255,145 262,152 297,127" fill={colorway.accent} />

              {/* Main Torso */}
              <path
                d="M 80 40 Q 150 70 220 40 L 240 100 L 225 350 Q 150 360 75 350 L 60 100 Z"
                fill={colorway.primary}
              />

              {/* Pattern Overlays */}
              {pattern === "sash" && (
                <path
                  d="M 90 40 L 150 40 L 235 320 L 205 345 Z"
                  fill={colorway.secondary}
                  opacity="0.8"
                />
              )}
              {pattern === "speedlines" && (
                <>
                  <path d="M 120 70 L 140 350 L 148 350 L 128 70 Z" fill={colorway.accent} opacity="0.3" />
                  <path d="M 160 70 L 180 350 L 188 350 L 168 70 Z" fill={colorway.accent} opacity="0.3" />
                </>
              )}

              {/* Fabric 3D Shadow overlay */}
              <path
                d="M 80 40 Q 150 70 220 40 L 240 100 L 225 350 Q 150 360 75 350 L 60 100 Z"
                fill="url(#fabricShade)"
              />

              {/* Collar */}
              <path
                d="M 105 40 Q 150 90 195 40 Q 150 65 105 40 Z"
                fill={colorway.secondary}
                stroke={colorway.accent}
                strokeWidth="3"
              />

              {/* Crest Badge (Left Chest) */}
              <g transform="translate(110, 120)">
                <path
                  d="M -12 -12 L 12 -12 Q 14 6 0 16 Q -14 6 -12 -12 Z"
                  fill={badgeMetal === "gold" ? "url(#goldMetal)" : "#94a3b8"}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <circle cx="0" cy="-16" r="2.5" fill={colorway.accent} />
                <text x="0" y="2" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
                  V
                </text>
              </g>

              {/* Atelier Mark (Right Chest) */}
              <g transform="translate(190, 120)">
                <line x1="-8" y1="-8" x2="8" y2="8" stroke={colorway.accent} strokeWidth="3" />
                <line x1="-3" y1="-8" x2="13" y2="8" stroke={colorway.accent} strokeWidth="3" />
              </g>

              {/* Sponsor / Motto */}
              <text
                x="150"
                y="190"
                textAnchor="middle"
                fill={colorway.accent}
                fontSize="13"
                fontWeight="900"
                letterSpacing="2"
                fontFamily="sans-serif"
              >
                {(slogan || "BELIEF OVER EVERYTHING").toUpperCase().slice(0, 20)}
              </text>

              {/* Front Number */}
              {playerNumber && (
                <text
                  x="150"
                  y="235"
                  textAnchor="middle"
                  fill={colorway.accent}
                  fontSize="28"
                  fontWeight="bold"
                  fontFamily="Impact, sans-serif"
                >
                  {playerNumber}
                </text>
              )}

              {/* Bottom Hem Tape */}
              <path
                d="M 75 344 Q 150 354 225 344 L 225 350 Q 150 360 75 350 Z"
                fill={colorway.accent}
              />
            </svg>
          </div>
        )}

        {/* ---------------- BACK VIEW ---------------- */}
        {currentAngle === "back" && (
          <div className="relative w-64 h-80 flex flex-col items-center justify-center transition-all duration-300 scale-100">
            <svg
              viewBox="0 0 300 380"
              className="w-full h-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
            >
              {/* Sleeves */}
              <path d="M 60 50 L 10 120 L 45 145 L 85 105 Z" fill={colorway.secondary} />
              <path d="M 240 50 L 290 120 L 255 145 L 215 105 Z" fill={colorway.secondary} />

              {/* Torso */}
              <path
                d="M 80 40 Q 150 48 220 40 L 240 100 L 225 350 Q 150 360 75 350 L 60 100 Z"
                fill={colorway.primary}
              />

              {/* Back Collar */}
              <path
                d="M 105 40 Q 150 48 195 40 L 195 48 Q 150 56 105 48 Z"
                fill={colorway.secondary}
                stroke={colorway.accent}
                strokeWidth="2"
              />

              {/* Player Name */}
              <text
                x="150"
                y="115"
                textAnchor="middle"
                fill={colorway.accent}
                fontSize="20"
                fontWeight="900"
                letterSpacing="4"
                fontFamily="'Arial Black', Impact, sans-serif"
                stroke={colorway.secondary}
                strokeWidth="3"
                paintOrder="stroke fill"
              >
                {(playerName || "VALIANT").toUpperCase()}
              </text>

              {/* Large Back Number */}
              <text
                x="150"
                y="225"
                textAnchor="middle"
                fill={colorway.accent}
                fontSize="90"
                fontWeight="900"
                fontFamily="Impact, sans-serif"
                stroke={colorway.secondary}
                strokeWidth="8"
                paintOrder="stroke fill"
              >
                {playerNumber || "94"}
              </text>

              {/* Authentication Label */}
              <rect
                x="100"
                y="305"
                width="100"
                height="22"
                fill="#000000"
                stroke={colorway.accent}
                strokeWidth="1"
                rx="3"
              />
              <text
                x="150"
                y="319"
                textAnchor="middle"
                fill={colorway.accent}
                fontSize="7"
                fontFamily="monospace"
                fontWeight="bold"
              >
                VALIANT // SPEC-94
              </text>
            </svg>
          </div>
        )}

        {/* ---------------- PROFILE ANGLE ---------------- */}
        {currentAngle === "angle" && (
          <div className="relative w-64 h-80 flex flex-col items-center justify-center transition-all duration-300">
            <svg viewBox="0 0 300 380" className="w-full h-full drop-shadow-2xl">
              <path
                d="M 100 45 L 210 65 L 195 350 L 95 330 Z"
                fill={colorway.primary}
              />
              <path
                d="M 65 65 L 115 50 L 105 150 L 60 140 Z"
                fill={colorway.secondary}
              />
              <path
                d="M 195 65 L 245 75 L 235 160 L 190 150 Z"
                fill={colorway.secondary}
              />
              <text
                x="150"
                y="200"
                textAnchor="middle"
                fill={colorway.accent}
                fontSize="45"
                fontWeight="bold"
                fontFamily="Impact"
                transform="rotate(6, 150, 200)"
              >
                {playerNumber || "94"}
              </text>
            </svg>
          </div>
        )}

        {/* ---------------- CLOSE-UP DETAIL ---------------- */}
        {currentAngle === "detail" && (
          <div className="relative w-64 h-80 flex flex-col items-center justify-center p-4 rounded-2xl bg-black/60 border border-white/10 text-center">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg border-2 mb-3"
              style={{
                backgroundColor: colorway.primary,
                borderColor: colorway.accent,
              }}
            >
              <div
                className="w-12 h-14 rounded-lg flex flex-col items-center justify-center shadow-md font-bold text-white text-lg"
                style={{ backgroundColor: colorway.secondary }}
              >
                <Sparkles className="w-4 h-4 text-amber-400 mb-0.5" />
                V
              </div>
            </div>
            <div className="text-sm font-bold text-white font-mono">
              3D SILICONE CREST
            </div>
            <p className="text-xs text-neutral-400 mt-1 font-mono">
              High-definition heat-bonded crest with {badgeMetal} finish and micro-jacquard fabric weave.
            </p>
          </div>
        )}

        {/* Left / Right Carousel Navigation Buttons */}
        <button
          type="button"
          onClick={handlePrev}
          className="absolute left-1 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-black border border-white/10 text-white z-10 shadow-lg"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="absolute right-1 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 hover:bg-black border border-white/10 text-white z-10 shadow-lg"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Angle Selector Tabs Bar */}
      <div className="w-full flex items-center justify-center gap-1.5 p-1 rounded-xl bg-black/60 border border-white/10 backdrop-blur z-10">
        {angles.map((a) => {
          const isSelected = currentAngle === a.id;
          const Icon = a.icon;
          return (
            <button
              key={a.id}
              type="button"
              onClick={() => {
                soundEffects.playTick(600);
                setCurrentAngle(a.id);
              }}
              className={`flex-1 flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg text-[11px] font-mono transition ${
                isSelected
                  ? "bg-amber-400 text-black font-bold shadow"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Icon className="w-3 h-3" />
              <span>{a.label}</span>
            </button>
          );
        })}
      </div>

    </div>
  );
}
