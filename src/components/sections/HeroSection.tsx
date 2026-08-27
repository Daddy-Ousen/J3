"use client";

import React, { useState, useEffect } from "react";
import { JerseyConfig, CameraViewPreset, SavedJerseyVaultItem } from "@/types/jersey";
import { JerseyCanvas } from "../3d/JerseyCanvas";
import { ConfiguratorDock } from "../configurator/ConfiguratorDock";
import { MobileJerseyViewer } from "../fallback/MobileJerseyViewer";
import { COLORWAYS } from "../configurator/ColorSwatchPicker";
import {
  Sparkles,
  ChevronDown,
  Shield,
  Layers,
  MousePointerClick,
  Info,
} from "lucide-react";
import { motion } from "framer-motion";

interface HeroSectionProps {
  config: JerseyConfig;
  onChangeConfig: (updates: Partial<JerseyConfig>) => void;
  onSaveToVault: (item: SavedJerseyVaultItem) => void;
  vaultCount: number;
}

export function HeroSection({
  config,
  onChangeConfig,
  onSaveToVault,
  vaultCount,
}: HeroSectionProps) {
  const [cameraPreset, setCameraPreset] = useState<CameraViewPreset>("front");
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(false);
  const [force3DOnMobile, setForce3DOnMobile] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  // Responsive viewport and reduced-motion detection
  useEffect(() => {
    const checkResponsive = () => {
      const isMobile = window.innerWidth < 640;
      setIsMobileViewport(isMobile);

      const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setPrefersReducedMotion(motionQuery.matches);
      if (motionQuery.matches) {
        setAutoRotate(false);
      }
    };

    checkResponsive();
    window.addEventListener("resize", checkResponsive);
    return () => window.removeEventListener("resize", checkResponsive);
  }, []);

  const handleUserInteraction = () => {
    // Disable auto-rotate once user manually drags the 3D model
    if (autoRotate) {
      setAutoRotate(false);
    }
  };

  // Determine if we should show mobile 2D fallback
  const shouldUseFallback = (isMobileViewport || prefersReducedMotion) && !force3DOnMobile;

  return (
    <section
      id="configurator"
      className="relative w-full min-h-screen pt-24 pb-16 flex flex-col justify-between overflow-hidden bg-radial-vignette bg-tech-grid"
    >
      {/* Background Ambience Glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[140px] opacity-15 pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: config.colorway.accent }}
      />

      {/* Main Studio Grid Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center">
        
        {/* Top Hero Brand Header & Badge */}
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-4 sm:mb-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-amber-400 text-xs font-mono backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERACTIVE 3D PROTOTYPE // REAL-TIME BESPOKE LAB</span>
          </motion.div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white font-athletic uppercase leading-none">
            WEAR THE <span className="text-amber-400">BELIEF</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 font-mono max-w-lg mx-auto">
            A jersey is not fabric. It is the armor of 90 minutes of faith.
            Customize your kit below with real-time 3D rendering.
          </p>
        </div>

        {/* 3D Studio & Configurator Dock Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* Left Column: 3D Stage or High-Performance 2D Fallback */}
          <div className="lg:col-span-7 h-[440px] sm:h-[520px] lg:h-[600px] w-full relative rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-2xl flex flex-col">
            
            {/* Stage HUD Overlays (Desktop 3D mode only) */}
            {!shouldUseFallback && (
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 pointer-events-none">
                <div className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur border border-white/10 text-[10px] font-mono text-neutral-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>STUDIO CAM // 60 FPS</span>
                </div>
                <div className="hidden sm:flex px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur border border-white/10 text-[10px] font-mono text-neutral-400 items-center gap-1.5">
                  <MousePointerClick className="w-3 h-3 text-amber-400" />
                  <span>DRAG TO ROTATE</span>
                </div>
              </div>
            )}

            {/* Live Render Area */}
            <div className="w-full h-full flex-1 relative">
              {shouldUseFallback ? (
                <MobileJerseyViewer
                  config={config}
                  onEnable3D={() => setForce3DOnMobile(true)}
                />
              ) : (
                <JerseyCanvas
                  config={config}
                  cameraPreset={cameraPreset}
                  autoRotate={autoRotate}
                  onUserInteraction={handleUserInteraction}
                />
              )}
            </div>

            {/* Bottom Spec Footer Pill (Desktop 3D mode) */}
            {!shouldUseFallback && (
              <div className="absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between pointer-events-none text-[10px] font-mono text-neutral-400">
                <span className="px-2 py-0.5 rounded bg-black/50 backdrop-blur border border-white/5">
                  MATERIAL // {config.finish.toUpperCase()}
                </span>
                <span className="px-2 py-0.5 rounded bg-black/50 backdrop-blur border border-white/5">
                  CREST // {config.badgeMetal.toUpperCase()}
                </span>
              </div>
            )}

          </div>

          {/* Right Column: Floating Glassmorphic Configurator Dock */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <ConfiguratorDock
              config={config}
              onChangeConfig={onChangeConfig}
              cameraPreset={cameraPreset}
              onSelectCameraPreset={setCameraPreset}
              autoRotate={autoRotate}
              onToggleAutoRotate={() => setAutoRotate(!autoRotate)}
              onSaveToVault={onSaveToVault}
              vaultCount={vaultCount}
            />
          </div>

        </div>

      </div>

      {/* Bottom Scroll Cue */}
      <div className="mt-8 text-center flex flex-col items-center justify-center">
        <a
          href="#manifesto"
          className="group flex flex-col items-center gap-1 text-neutral-500 hover:text-amber-400 transition"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase group-hover:text-amber-400">
            DISCOVER THE MANIFESTO
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce text-amber-400" />
        </a>
      </div>

    </section>
  );
}
