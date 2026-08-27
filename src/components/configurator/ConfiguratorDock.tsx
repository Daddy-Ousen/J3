"use client";

import React, { useState } from "react";
import { JerseyConfig, Colorway, CameraViewPreset, SavedJerseyVaultItem } from "@/types/jersey";
import { ColorSwatchPicker } from "./ColorSwatchPicker";
import { PersonalizeInput } from "./PersonalizeInput";
import { CameraControls } from "./CameraControls";
import { VaultDrawer } from "./VaultDrawer";
import { soundEffects } from "../ui/SoundEffects";
import {
  Palette,
  Sparkles,
  Sliders,
  BookmarkPlus,
  RotateCcw,
  Layers,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface ConfiguratorDockProps {
  config: JerseyConfig;
  onChangeConfig: (updates: Partial<JerseyConfig>) => void;
  cameraPreset: CameraViewPreset;
  onSelectCameraPreset: (preset: CameraViewPreset) => void;
  autoRotate: boolean;
  onToggleAutoRotate: () => void;
  onSaveToVault: (item: SavedJerseyVaultItem) => void;
  vaultCount: number;
}

type ActiveTab = "palette" | "personalize" | "patterns";

export function ConfiguratorDock({
  config,
  onChangeConfig,
  cameraPreset,
  onSelectCameraPreset,
  autoRotate,
  onToggleAutoRotate,
  onSaveToVault,
  vaultCount,
}: ConfiguratorDockProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("palette");
  const [isVaultOpen, setIsVaultOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleReset = () => {
    soundEffects.playClick(320);
    onChangeConfig({
      playerName: "VALIANT",
      playerNumber: "94",
      slogan: "BELIEF OVER EVERYTHING",
      pattern: "minimal",
      finish: "satin-sheen",
      badgeMetal: "gold",
    });
  };

  return (
    <>
      <div className="flex flex-col gap-3 w-full max-w-md pointer-events-auto">
        
        {/* Top Floating Action Bar: Camera Presets & Orbit Control */}
        <div className="flex items-center justify-between gap-2">
          <CameraControls
            currentPreset={cameraPreset}
            onSelectPreset={onSelectCameraPreset}
            autoRotate={autoRotate}
            onToggleAutoRotate={onToggleAutoRotate}
          />

          {/* Quick Collapse button for mobile screen clearance */}
          <button
            type="button"
            onClick={() => {
              soundEffects.playTick(500);
              setIsCollapsed(!isCollapsed);
            }}
            className="md:hidden flex items-center justify-center p-2 rounded-xl bg-black/60 border border-white/10 text-neutral-400 hover:text-white"
          >
            {isCollapsed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* Master Glassmorphism Configuration Card */}
        {!isCollapsed && (
          <div className="glass-panel rounded-2xl p-4 sm:p-5 shadow-2xl border border-white/10 backdrop-blur-2xl transition-all duration-300">
            
            {/* Header: Title & Reset */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono font-bold tracking-widest text-white uppercase">
                  STUDIO CONFIGURATOR // LIVE
                </span>
              </div>

              <button
                type="button"
                onClick={handleReset}
                title="Reset to default"
                className="text-[11px] font-mono text-neutral-400 hover:text-amber-400 flex items-center gap-1 transition"
              >
                <RotateCcw className="w-3 h-3" />
                RESET
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-black/40 border border-white/5 mb-4">
              <button
                type="button"
                onClick={() => {
                  soundEffects.playClick(480);
                  setActiveTab("palette");
                }}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-mono transition ${
                  activeTab === "palette"
                    ? "bg-white/15 text-white font-semibold shadow"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                <span>Colorways</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEffects.playClick(520);
                  setActiveTab("personalize");
                }}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-mono transition ${
                  activeTab === "personalize"
                    ? "bg-white/15 text-white font-semibold shadow"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Identity</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEffects.playClick(560);
                  setActiveTab("patterns");
                }}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-mono transition ${
                  activeTab === "patterns"
                    ? "bg-white/15 text-white font-semibold shadow"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Weave</span>
              </button>
            </div>

            {/* Tab Contents */}
            <div className="min-h-[170px] flex flex-col justify-between">
              {activeTab === "palette" && (
                <ColorSwatchPicker
                  selectedColorway={config.colorway}
                  onSelectColorway={(cw: Colorway) => {
                    onChangeConfig({ colorway: cw });
                  }}
                />
              )}

              {activeTab === "personalize" && (
                <PersonalizeInput
                  config={config}
                  onChange={onChangeConfig}
                />
              )}

              {activeTab === "patterns" && (
                <div className="space-y-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    Texture & Architectural Knits
                  </span>

                  <PersonalizeInput
                    config={config}
                    onChange={onChangeConfig}
                  />
                </div>
              )}
            </div>

            {/* Bottom Actions: Save to Vault */}
            <div className="pt-4 mt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  soundEffects.playClick(750);
                  setIsVaultOpen(true);
                }}
                className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-athletic font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-400/20 transition active:scale-[0.99]"
              >
                <BookmarkPlus className="w-4 h-4 text-black" />
                Save Custom Kit Spec ({vaultCount > 0 ? `${vaultCount} in Vault` : "Generate Spec"})
              </button>
            </div>

          </div>
        )}

      </div>

      {/* Vault Passport Modal */}
      <VaultDrawer
        isOpen={isVaultOpen}
        onClose={() => setIsVaultOpen(false)}
        config={config}
        onSave={onSaveToVault}
      />
    </>
  );
}
