"use client";

import React, { useState, useCallback } from "react";
import { JerseyConfig, SavedJerseyVaultItem } from "@/types/jersey";
import { COLORWAYS } from "@/components/configurator/ColorSwatchPicker";
import { Navbar } from "@/components/ui/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { ProductGridSection } from "@/components/sections/ProductGridSection";
import { FabricAnatomySection } from "@/components/sections/FabricAnatomySection";
import { RitualStoriesSection } from "@/components/sections/RitualStoriesSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { VaultDrawer } from "@/components/configurator/VaultDrawer";
import { Toast } from "@/components/ui/Toast";

export default function HomePage() {
  // Master Jersey Customizer State
  const [config, setConfig] = useState<JerseyConfig>({
    colorway: COLORWAYS[0],
    playerName: "VALIANT",
    playerNumber: "94",
    slogan: "BELIEF OVER EVERYTHING",
    pattern: "minimal",
    finish: "satin-sheen",
    showCrest: true,
    showBackSlogan: true,
    badgeMetal: "gold",
  });

  // Vault Stored Kits
  const [vaultList, setVaultList] = useState<SavedJerseyVaultItem[]>([]);
  const [isVaultDrawerOpen, setIsVaultDrawerOpen] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastText(msg);
  }, []);

  const handleUpdateConfig = useCallback((updates: Partial<JerseyConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  }, []);

  const handleSaveToVault = useCallback((item: SavedJerseyVaultItem) => {
    setVaultList((prev) => [item, ...prev]);
    showToast(`Kit Spec ${item.serialNumber} saved to Vault!`);
  }, [showToast]);

  const handleCustomizeFromGrid = useCallback((colorwayId: string) => {
    const found = COLORWAYS.find((c) => c.id === colorwayId) || COLORWAYS[0];
    setConfig((prev) => ({ ...prev, colorway: found }));
    showToast(`Loaded ${found.name} into 3D Studio`);
  }, [showToast]);

  return (
    <main className="relative min-h-screen bg-[#07080b] text-foreground flex flex-col selection:bg-amber-400 selection:text-black">
      
      {/* Sticky Navigation Bar with Vault Counter & Audio FX */}
      <Navbar
        vaultCount={vaultList.length}
        onOpenVault={() => setIsVaultDrawerOpen(true)}
      />

      {/* Hero Section: Interactive 3D Configurator Studio & Fallback */}
      <HeroSection
        config={config}
        onChangeConfig={handleUpdateConfig}
        onSaveToVault={handleSaveToVault}
        vaultCount={vaultList.length}
      />

      {/* The Emotional Weight of the Jersey Manifesto */}
      <ManifestoSection />

      {/* The Drop Vault: Limited Matchday Product Grid */}
      <ProductGridSection onCustomizeItem={handleCustomizeFromGrid} />

      {/* Fabric Anatomy & Engineering Deep-Dive */}
      <FabricAnatomySection />

      {/* Matchday Rituals & Fan Community Stories */}
      <RitualStoriesSection />

      {/* Footer, Sizing Dispatch & Credentials */}
      <FooterSection />

      {/* Vault Archive Drawer / Modal */}
      <VaultDrawer
        isOpen={isVaultDrawerOpen}
        onClose={() => setIsVaultDrawerOpen(false)}
        config={config}
        onSave={handleSaveToVault}
      />

      {/* Notification Toast */}
      <Toast
        message={toastText}
        onClose={() => setToastText(null)}
      />

    </main>
  );
}
