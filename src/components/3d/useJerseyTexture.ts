import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { JerseyConfig } from "@/types/jersey";

export interface JerseyTextures {
  frontTexture: THREE.CanvasTexture | null;
  backTexture: THREE.CanvasTexture | null;
}

export function useJerseyTextures(config: JerseyConfig): JerseyTextures {
  const [textures, setTextures] = useState<JerseyTextures>({
    frontTexture: null,
    backTexture: null,
  });

  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const frontTexRef = useRef<THREE.CanvasTexture | null>(null);
  const backTexRef = useRef<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!frontCanvasRef.current) {
      const fCanvas = document.createElement("canvas");
      fCanvas.width = 1024;
      fCanvas.height = 1024;
      frontCanvasRef.current = fCanvas;

      const fTex = new THREE.CanvasTexture(fCanvas);
      fTex.colorSpace = THREE.SRGBColorSpace;
      fTex.generateMipmaps = true;
      fTex.minFilter = THREE.LinearMipmapLinearFilter;
      fTex.magFilter = THREE.LinearFilter;
      fTex.anisotropy = 8;
      frontTexRef.current = fTex;
    }

    if (!backCanvasRef.current) {
      const bCanvas = document.createElement("canvas");
      bCanvas.width = 1024;
      bCanvas.height = 1024;
      backCanvasRef.current = bCanvas;

      const bTex = new THREE.CanvasTexture(bCanvas);
      bTex.colorSpace = THREE.SRGBColorSpace;
      bTex.generateMipmaps = true;
      bTex.minFilter = THREE.LinearMipmapLinearFilter;
      bTex.magFilter = THREE.LinearFilter;
      bTex.anisotropy = 8;
      backTexRef.current = bTex;
    }

    const { colorway, playerName, playerNumber, slogan, pattern, badgeMetal } = config;
    const { primary, secondary, accent } = colorway;

    // 1. FRONT CANVAS
    const fCanvas = frontCanvasRef.current;
    const fCtx = fCanvas?.getContext("2d");
    if (fCtx) {
      fCtx.clearRect(0, 0, 1024, 1024);
      fCtx.fillStyle = primary;
      fCtx.fillRect(0, 0, 1024, 1024);

      // Micro fabric weave
      fCtx.fillStyle = "#ffffff";
      fCtx.globalAlpha = 0.04;
      for (let y = 0; y < 1024; y += 8) fCtx.fillRect(0, y, 1024, 2);
      for (let x = 0; x < 1024; x += 8) fCtx.fillRect(x, 0, 2, 1024);
      fCtx.globalAlpha = 1.0;

      // Pattern
      if (pattern === "speedlines") {
        fCtx.fillStyle = secondary;
        fCtx.globalAlpha = 0.4;
        for (let i = -100; i < 1100; i += 70) {
          fCtx.beginPath();
          fCtx.moveTo(i, 0);
          fCtx.lineTo(i + 140, 1024);
          fCtx.lineTo(i + 165, 1024);
          fCtx.lineTo(i + 25, 0);
          fCtx.closePath();
          fCtx.fill();
        }
        fCtx.globalAlpha = 1.0;
      } else if (pattern === "sash") {
        fCtx.fillStyle = secondary;
        fCtx.globalAlpha = 0.85;
        fCtx.beginPath();
        fCtx.moveTo(80, 0);
        fCtx.lineTo(380, 0);
        fCtx.lineTo(1024, 750);
        fCtx.lineTo(1024, 980);
        fCtx.closePath();
        fCtx.fill();

        fCtx.strokeStyle = accent;
        fCtx.lineWidth = 8;
        fCtx.beginPath();
        fCtx.moveTo(80, 0);
        fCtx.lineTo(1024, 750);
        fCtx.stroke();
        fCtx.globalAlpha = 1.0;
      } else if (pattern === "jacquard") {
        fCtx.strokeStyle = secondary;
        fCtx.globalAlpha = 0.4;
        fCtx.lineWidth = 2.5;
        const hexSize = 28;
        for (let y = 30; y < 1000; y += hexSize * 1.5) {
          for (let x = 30; x < 1000; x += hexSize * Math.sqrt(3)) {
            fCtx.beginPath();
            for (let s = 0; s < 6; s++) {
              const ang = (s * Math.PI) / 3;
              const hx = x + hexSize * Math.cos(ang);
              const hy = y + hexSize * Math.sin(ang);
              if (s === 0) fCtx.moveTo(hx, hy);
              else fCtx.lineTo(hx, hy);
            }
            fCtx.closePath();
            fCtx.stroke();
          }
        }
        fCtx.globalAlpha = 1.0;
      } else if (pattern === "monogram") {
        fCtx.fillStyle = secondary;
        fCtx.globalAlpha = 0.22;
        for (let y = 60; y < 960; y += 75) {
          for (let x = 60; x < 960; x += 75) {
            fCtx.beginPath();
            fCtx.moveTo(x, y - 16);
            fCtx.lineTo(x + 18, y + 12);
            fCtx.lineTo(x, y + 6);
            fCtx.lineTo(x - 18, y + 12);
            fCtx.closePath();
            fCtx.fill();
          }
        }
        fCtx.globalAlpha = 1.0;
      } else {
        // Minimalist side flank bands
        fCtx.fillStyle = secondary;
        fCtx.globalAlpha = 0.45;
        fCtx.fillRect(0, 0, 140, 1024);
        fCtx.fillRect(884, 0, 140, 1024);
        fCtx.globalAlpha = 1.0;
      }

      // Top Collar tape & Bottom hem trim
      fCtx.fillStyle = secondary;
      fCtx.fillRect(0, 0, 1024, 70);
      fCtx.fillStyle = accent;
      fCtx.fillRect(0, 64, 1024, 8);
      fCtx.fillStyle = accent;
      fCtx.fillRect(0, 970, 1024, 12);

      // Chest Sponsor / Manifesto Motto
      fCtx.save();
      fCtx.textAlign = "center";
      fCtx.textBaseline = "middle";
      fCtx.fillStyle = accent;
      fCtx.font = "900 48px 'Arial Black', Impact, sans-serif";
      const displaySlogan = (slogan || "BELIEF OVER EVERYTHING").toUpperCase();
      fCtx.fillText(displaySlogan, 512, 500);

      // Front Mini Squad Number
      if (playerNumber) {
        fCtx.font = "bold 70px Impact, sans-serif";
        fCtx.fillStyle = accent;
        fCtx.fillText(playerNumber, 512, 600);
      }
      fCtx.restore();

      if (frontTexRef.current) {
        frontTexRef.current.needsUpdate = true;
      }
    }

    // 2. BACK CANVAS
    const bCanvas = backCanvasRef.current;
    const bCtx = bCanvas?.getContext("2d");
    if (bCtx) {
      bCtx.clearRect(0, 0, 1024, 1024);
      bCtx.fillStyle = primary;
      bCtx.fillRect(0, 0, 1024, 1024);

      // Micro fabric weave
      bCtx.fillStyle = "#ffffff";
      bCtx.globalAlpha = 0.04;
      for (let y = 0; y < 1024; y += 8) bCtx.fillRect(0, y, 1024, 2);
      for (let x = 0; x < 1024; x += 8) bCtx.fillRect(x, 0, 2, 1024);
      bCtx.globalAlpha = 1.0;

      // Collar trim & hem tape
      bCtx.fillStyle = secondary;
      bCtx.fillRect(0, 0, 1024, 70);
      bCtx.fillStyle = accent;
      bCtx.fillRect(0, 64, 1024, 8);
      bCtx.fillStyle = accent;
      bCtx.fillRect(0, 970, 1024, 12);

      bCtx.save();
      bCtx.textAlign = "center";
      bCtx.textBaseline = "middle";

      // Player Name (Upper Back)
      const upperName = (playerName || "VALIANT").trim().toUpperCase();
      bCtx.font = "900 80px 'Arial Black', Impact, sans-serif";

      // Stroke & shadow
      bCtx.strokeStyle = secondary;
      bCtx.lineWidth = 14;
      bCtx.strokeText(upperName, 512, 280);

      bCtx.fillStyle = accent;
      bCtx.fillText(upperName, 512, 280);

      // Large Athletic Squad Number (Center Back)
      const num = playerNumber || "94";
      bCtx.font = "900 300px Impact, 'Arial Black', sans-serif";

      // Bold number double stroke
      bCtx.strokeStyle = secondary;
      bCtx.lineWidth = 32;
      bCtx.strokeText(num, 512, 540);

      bCtx.strokeStyle = primary;
      bCtx.lineWidth = 12;
      bCtx.strokeText(num, 512, 540);

      bCtx.fillStyle = accent;
      bCtx.fillText(num, 512, 540);

      // Lower back authentication badge
      bCtx.fillStyle = "rgba(0, 0, 0, 0.7)";
      bCtx.fillRect(332, 860, 360, 56);
      bCtx.strokeStyle = accent;
      bCtx.lineWidth = 2;
      bCtx.strokeRect(332, 860, 360, 56);

      bCtx.font = "bold 17px monospace";
      bCtx.fillStyle = accent;
      bCtx.fillText("VALIANT ATELIER // SPEC-94 // AUTHENTIC", 512, 888);

      bCtx.restore();

      if (backTexRef.current) {
        backTexRef.current.needsUpdate = true;
      }
    }

    setTextures({
      frontTexture: frontTexRef.current,
      backTexture: backTexRef.current,
    });
  }, [config]);

  return textures;
}
