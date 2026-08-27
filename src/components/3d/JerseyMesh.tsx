"use client";

import React, { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import { JerseyConfig } from "@/types/jersey";
import { useJerseyTextures } from "./useJerseyTexture";

interface JerseyMeshProps {
  config: JerseyConfig;
  isFloating?: boolean;
}

/**
 * ============================================================================
 * 3D JERSEY MESH (PROTOTYPE STAND-IN PRIMITIVE)
 * ============================================================================
 * 
 * NOTE FOR PRODUCTION HANDOFF:
 * When a production-ready GLTF/GLB jersey model (e.g. exported from Clo3D / Blender)
 * is available, swap out this procedural compound mesh with the following block:
 * 
 * ----------------------------------------------------------------------------
 * const { nodes, materials } = useGLTF('/models/authentic-jersey.glb');
 * return (
 *   <mesh
 *     geometry={nodes.Jersey_Torso.geometry}
 *     material={materials.JerseyFabric}
 *   >
 *     <meshStandardMaterial map={frontTexture} roughness={0.45} />
 *   </mesh>
 * );
 * ----------------------------------------------------------------------------
 */
export function JerseyMesh({ config, isFloating = true }: JerseyMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { frontTexture, backTexture } = useJerseyTextures(config);

  // Subtle breathing idle animation for organic cloth feel
  useFrame((state) => {
    if (groupRef.current && isFloating) {
      const t = state.clock.getElapsedTime();
      const breathe = 1 + Math.sin(t * 1.5) * 0.006;
      groupRef.current.scale.set(breathe, breathe, breathe);
    }
  });

  const roughness =
    config.finish === "matte"
      ? 0.75
      : config.finish === "satin-sheen"
      ? 0.35
      : 0.55;

  const metalness = config.finish === "satin-sheen" ? 0.2 : 0.05;

  return (
    <Float
      speed={isFloating ? 1.4 : 0}
      rotationIntensity={isFloating ? 0.2 : 0}
      floatIntensity={isFloating ? 0.3 : 0}
      floatingRange={[-0.04, 0.04]}
    >
      <group ref={groupRef} position={[0, -0.15, 0]} dispose={null}>
        
        {/* ================= MAIN ATHLETIC TORSO ================= */}
        <RoundedBox
          args={[1.65, 2.2, 0.6]}
          radius={0.22}
          smoothness={4}
          position={[0, 0, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={config.colorway.primary}
            roughness={roughness}
            metalness={metalness}
          />
        </RoundedBox>

        {/* ================= FRONT CHEST DYNAMIC GRAPHIC PANEL ================= */}
        {frontTexture && (
          <mesh position={[0, -0.02, 0.306]} castShadow receiveShadow>
            <planeGeometry args={[1.56, 2.08]} />
            <meshStandardMaterial
              map={frontTexture}
              color="#ffffff"
              transparent={true}
              roughness={roughness}
              metalness={metalness}
              polygonOffset
              polygonOffsetFactor={-1}
            />
          </mesh>
        )}

        {/* ================= BACK PANEL DYNAMIC IDENTITY (NAME & NUMBER) ================= */}
        {backTexture && (
          <mesh position={[0, -0.02, -0.306]} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
            <planeGeometry args={[1.56, 2.08]} />
            <meshStandardMaterial
              map={backTexture}
              color="#ffffff"
              transparent={true}
              roughness={roughness}
              metalness={metalness}
              polygonOffset
              polygonOffsetFactor={-1}
            />
          </mesh>
        )}

        {/* ================= LEFT SLEEVE ================= */}
        <group position={[-0.98, 0.65, 0]} rotation={[0, 0, 0.42]}>
          <RoundedBox
            args={[0.65, 0.95, 0.54]}
            radius={0.16}
            smoothness={4}
            castShadow
          >
            <meshStandardMaterial
              color={config.colorway.secondary}
              roughness={roughness}
              metalness={metalness}
            />
          </RoundedBox>
          <mesh position={[0, -0.44, 0]}>
            <cylinderGeometry args={[0.26, 0.26, 0.12, 24]} />
            <meshStandardMaterial
              color={config.colorway.accent}
              roughness={0.4}
              metalness={0.2}
            />
          </mesh>
        </group>

        {/* ================= RIGHT SLEEVE ================= */}
        <group position={[0.98, 0.65, 0]} rotation={[0, 0, -0.42]}>
          <RoundedBox
            args={[0.65, 0.95, 0.54]}
            radius={0.16}
            smoothness={4}
            castShadow
          >
            <meshStandardMaterial
              color={config.colorway.secondary}
              roughness={roughness}
              metalness={metalness}
            />
          </RoundedBox>
          <mesh position={[0, -0.44, 0]}>
            <cylinderGeometry args={[0.26, 0.26, 0.12, 24]} />
            <meshStandardMaterial
              color={config.colorway.accent}
              roughness={0.4}
              metalness={0.2}
            />
          </mesh>
        </group>

        {/* ================= COLLAR / NECK RIBBING ================= */}
        <group position={[0, 1.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <torusGeometry args={[0.42, 0.09, 16, 36, Math.PI * 1.85]} />
            <meshStandardMaterial
              color={config.colorway.secondary}
              roughness={0.45}
            />
          </mesh>
          <mesh position={[0, 0, -0.02]}>
            <torusGeometry args={[0.39, 0.03, 12, 32]} />
            <meshStandardMaterial
              color={config.colorway.accent}
              roughness={0.25}
              metalness={0.8}
            />
          </mesh>
        </group>

        {/* ================= 3D ELEVATED SILICONE CREST BADGE ================= */}
        {config.showCrest && (
          <group position={[-0.42, 0.48, 0.32]} rotation={[0, 0.08, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.13, 0.13, 0.03, 6]} />
              <meshStandardMaterial
                color={
                  config.badgeMetal === "gold"
                    ? "#fbbf24"
                    : config.badgeMetal === "chrome"
                    ? "#e2e8f0"
                    : "#0f172a"
                }
                roughness={config.badgeMetal === "matte-black" ? 0.6 : 0.15}
                metalness={config.badgeMetal === "matte-black" ? 0.1 : 0.9}
              />
            </mesh>
            <mesh position={[0, 0.16, 0.01]} rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[0.045, 0.045, 0.02]} />
              <meshStandardMaterial
                color={config.badgeMetal === "gold" ? "#fde047" : "#ffffff"}
                roughness={0.1}
                metalness={0.95}
              />
            </mesh>
          </group>
        )}

        {/* ================= 3D BRAND LOGO ON RIGHT CHEST ================= */}
        <group position={[0.45, 0.48, 0.32]} rotation={[0, -0.08, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.14, 0.04, 0.02]} />
            <meshStandardMaterial
              color={config.colorway.accent}
              roughness={0.2}
              metalness={0.7}
            />
          </mesh>
        </group>

        {/* ================= LOWER HEM AUTHENTICITY BADGE ================= */}
        <mesh position={[-0.55, -0.92, 0.318]}>
          <planeGeometry args={[0.22, 0.12]} />
          <meshStandardMaterial
            color="#111827"
            roughness={0.3}
            metalness={0.6}
          />
        </mesh>

      </group>
    </Float>
  );
}
