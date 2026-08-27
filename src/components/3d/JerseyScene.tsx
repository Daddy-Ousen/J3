"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
  PerspectiveCamera,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { JerseyConfig, CameraViewPreset } from "@/types/jersey";
import { JerseyMesh } from "./JerseyMesh";

interface JerseySceneProps {
  config: JerseyConfig;
  cameraPreset: CameraViewPreset;
  autoRotate: boolean;
  onUserInteraction: () => void;
}

// Camera target coordinates for smooth preset transitions
const CAMERA_PRESETS: Record<CameraViewPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  front: { pos: [0, 0, 4.2], target: [0, 0, 0] },
  back: { pos: [0, 0, -4.2], target: [0, 0, 0] },
  collar: { pos: [0, 1.1, 2.2], target: [0, 0.7, 0] },
  iso: { pos: [2.8, 1.4, 3.2], target: [0, 0, 0] },
};

export function JerseyScene({
  config,
  cameraPreset,
  autoRotate,
  onUserInteraction,
}: JerseySceneProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const targetCamPos = useRef(new THREE.Vector3(...CAMERA_PRESETS[cameraPreset].pos));
  const targetLookAt = useRef(new THREE.Vector3(...CAMERA_PRESETS[cameraPreset].target));

  // Update target coordinates when preset changes
  useEffect(() => {
    const preset = CAMERA_PRESETS[cameraPreset] || CAMERA_PRESETS.front;
    targetCamPos.current.set(...preset.pos);
    targetLookAt.current.set(...preset.target);
  }, [cameraPreset]);

  // Smooth camera lerp transition
  useFrame(({ camera }) => {
    camera.position.lerp(targetCamPos.current, 0.08);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetLookAt.current, 0.08);
      controlsRef.current.update();
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 4.2]} fov={45} />

      {/* Studio Lighting System */}
      <ambientLight intensity={0.7} />
      
      {/* Key Directional Light (Warm Studio Key) */}
      <directionalLight
        position={[4, 5, 4]}
        intensity={1.8}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />

      {/* Fill Light (Soft Cool Cyan/White) */}
      <directionalLight
        position={[-4, 2, -2]}
        intensity={1.0}
        color="#cffafe"
      />

      {/* Rim Light (High-Angle Backlight for Fabric Silhouette) */}
      <directionalLight
        position={[0, 4, -4]}
        intensity={2.2}
        color="#fbbf24"
      />

      {/* Bottom Uplight for Underarm & Waist definition */}
      <pointLight position={[0, -2, 2]} intensity={0.5} color="#ffffff" />

      {/* Drei Studio Environment */}
      <Environment preset="city" environmentIntensity={0.65} />

      {/* The 3D Jersey Stand-in Mesh */}
      <JerseyMesh config={config} isFloating={autoRotate} />

      {/* Ground Contact Shadow for realistic floor anchoring */}
      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.65}
        scale={6}
        blur={2.4}
        far={3.5}
        color="#000000"
      />

      {/* OrbitControls: Rotation only, damping enabled, auto-rotate until interacted */}
      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        autoRotate={autoRotate}
        autoRotateSpeed={1.2}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.75}
        dampingFactor={0.06}
        onStart={() => {
          onUserInteraction();
        }}
      />
    </>
  );
}
