"use client";

import React, { useState, useEffect } from "react";
import { soundEffects } from "./SoundEffects";
import {
  Shield,
  Volume2,
  VolumeX,
  Bookmark,
  Menu,
  X,
  Sparkles,
  ShoppingBag,
} from "lucide-react";

interface NavbarProps {
  vaultCount: number;
  onOpenVault: () => void;
}

export function Navbar({ vaultCount, onOpenVault }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleToggleSound = () => {
    const state = soundEffects.toggleSound();
    setIsMuted(!state);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#07080b]/85 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo & Monogram */}
        <a
          href="#"
          className="flex items-center gap-2.5 group"
          onClick={() => soundEffects.playTick(500)}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 shadow-lg shadow-amber-400/20 group-hover:scale-105 transition">
            <div className="w-full h-full bg-[#07080b] rounded-[6px] flex items-center justify-center">
              <Shield className="w-4 h-4 text-amber-400" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-athletic font-bold text-sm tracking-wider text-white flex items-center gap-1.5">
              VALIANT
              <span className="text-[10px] font-mono font-normal text-amber-400 px-1.5 py-0.2 rounded bg-amber-400/10 border border-amber-400/20">
                ATELIER 94
              </span>
            </span>
            <span className="text-[9px] font-mono text-neutral-400 tracking-widest uppercase">
              The Sacred Thread
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <a
            href="#configurator"
            onClick={() => soundEffects.playClick(450)}
            className="text-xs font-mono text-neutral-300 hover:text-amber-400 transition flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3 text-amber-400" />
            3D Studio
          </a>
          <a
            href="#manifesto"
            onClick={() => soundEffects.playClick(450)}
            className="text-xs font-mono text-neutral-300 hover:text-amber-400 transition"
          >
            Manifesto
          </a>
          <a
            href="#drops"
            onClick={() => soundEffects.playClick(450)}
            className="text-xs font-mono text-neutral-300 hover:text-amber-400 transition"
          >
            Drop Vault
          </a>
          <a
            href="#anatomy"
            onClick={() => soundEffects.playClick(450)}
            className="text-xs font-mono text-neutral-300 hover:text-amber-400 transition"
          >
            Fabric Anatomy
          </a>
          <a
            href="#stories"
            onClick={() => soundEffects.playClick(450)}
            className="text-xs font-mono text-neutral-300 hover:text-amber-400 transition"
          >
            The Ritual
          </a>
        </nav>

        {/* Right Controls: Audio FX & Vault Cart */}
        <div className="flex items-center gap-2.5">
          
          {/* Audio Feedback Toggle */}
          <button
            type="button"
            onClick={handleToggleSound}
            title={isMuted ? "Unmute Tactile Sound Effects" : "Mute Sound Effects"}
            className={`p-2 rounded-xl border text-xs font-mono transition flex items-center gap-1.5 ${
              !isMuted
                ? "bg-amber-400/15 border-amber-400/40 text-amber-400 shadow-sm"
                : "bg-white/5 hover:bg-white/10 border-white/10 text-neutral-400 hover:text-white"
            }`}
          >
            {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span className="text-[10px] hidden sm:inline">{!isMuted ? "AUDIO ON" : "AUDIO"}</span>
          </button>

          {/* Vault Specs Counter Drawer Trigger */}
          <button
            type="button"
            onClick={() => {
              soundEffects.playClick(600);
              onOpenVault();
            }}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-mono transition"
          >
            <Bookmark className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Kit Vault</span>
            <span className="w-5 h-5 rounded-full bg-amber-400 text-black text-[10px] font-bold flex items-center justify-center">
              {vaultCount}
            </span>
          </button>

          {/* Pre-order Cart Button (Demo Stub) */}
          <button
            type="button"
            onClick={() => {
              soundEffects.playClick(650);
              alert("Valiant Atelier Prototype: Cart and checkout are non-functional demonstration UI.");
            }}
            className="hidden lg:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:opacity-90 text-black text-xs font-athletic font-bold tracking-wider transition shadow-md shadow-amber-500/20"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>PRE-ORDER</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-neutral-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/10 bg-[#07080b]/95 backdrop-blur-2xl px-6 py-5 space-y-4 shadow-2xl">
          <nav className="flex flex-col space-y-3 font-mono text-sm">
            <a
              href="#configurator"
              onClick={() => setMobileMenuOpen(false)}
              className="text-neutral-200 hover:text-amber-400 flex items-center gap-2 py-1"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              3D Configurator Studio
            </a>
            <a
              href="#manifesto"
              onClick={() => setMobileMenuOpen(false)}
              className="text-neutral-200 hover:text-amber-400 py-1"
            >
              The Manifesto
            </a>
            <a
              href="#drops"
              onClick={() => setMobileMenuOpen(false)}
              className="text-neutral-200 hover:text-amber-400 py-1"
            >
              Drop Vault (Curated Kits)
            </a>
            <a
              href="#anatomy"
              onClick={() => setMobileMenuOpen(false)}
              className="text-neutral-200 hover:text-amber-400 py-1"
            >
              Fabric Anatomy
            </a>
            <a
              href="#stories"
              onClick={() => setMobileMenuOpen(false)}
              className="text-neutral-200 hover:text-amber-400 py-1"
            >
              The Matchday Ritual
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
