"use client";

import React, { Suspense, useState, useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import { JerseyConfig, CameraViewPreset } from "@/types/jersey";
import { JerseyScene } from "./JerseyScene";
import { StudioLoader } from "./StudioLoader";

interface JerseyCanvasProps {
  config: JerseyConfig;
  cameraPreset: CameraViewPreset;
  autoRotate: boolean;
  onUserInteraction: () => void;
}

/**
 * ============================================================================
 * 3D JERSEY CANVAS CONTAINER
 * ============================================================================
 * 
 * PERFORMANCE & DRAW-CALL BUDGET NOTES:
 * 1. Pixel Ratio (DPR) is clamped to [1, 2] to prevent frame drops on 3x Retina/4K displays.
 * 2. Mesh draw-calls are restricted to a single compound hierarchy (under 6 draw calls).
 * 3. Text and patterns are dynamically baked into a single 1024x1024 CanvasTexture
 *    rather than loading multiple uncompressed PNGs or spawning costly 3D text geometries.
 * 4. Power preference is set to 'high-performance' with antialiasing enabled.
 */
export function JerseyCanvas({
  config,
  cameraPreset,
  autoRotate,
  onUserInteraction,
}: JerseyCanvasProps) {
  const [hasLoaded, setHasLoaded] = useState(false);

  const handleLoaded = useCallback(() => {
    setHasLoaded(true);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[480px] select-none touch-none">
      {/* Studio Loading Overlay */}
      {!hasLoaded && <StudioLoader onLoaded={handleLoaded} />}

      {/* 3D Canvas Context */}
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        <Suspense fallback={null}>
          <JerseyScene
            config={config}
            cameraPreset={cameraPreset}
            autoRotate={autoRotate}
            onUserInteraction={onUserInteraction}
          />
        </Suspense>
      </Canvas>

      {/* Subtle Studio Vignette Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-radial-vignette opacity-80" />
    </div>
  );
}
