"use client";

import React, { useState } from "react";
import { soundEffects } from "../ui/SoundEffects";
import {
  Shield,
  Send,
  ArrowUp,
  Leaf,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export function FooterSection() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    soundEffects.playVaultSuccess();
    setIsSubscribed(true);
  };

  const scrollToTop = () => {
    soundEffects.playClick(700);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-[#050608] border-t border-white/10 text-neutral-400 font-mono text-xs">
      
      {/* Top Dispatch Newsletter Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6 space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-amber-400 font-bold uppercase tracking-wider text-xs">
                THE KIT VAULT DISPATCH
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white font-athletic uppercase">
              Early Drop Access & Bespoke Invitations
            </h3>
            <p className="text-neutral-400 text-xs font-sans max-w-md">
              Receive secret release codes 2 hours before general drops. Never miss a 500-unit limited matchday run.
            </p>
          </div>

          <div className="lg:col-span-6">
            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER ATELIER DISPATCH EMAIL..."
                  className="flex-1 px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-white font-mono text-xs placeholder:text-neutral-600 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-athletic font-bold text-xs uppercase tracking-wider transition flex items-center gap-1.5 shadow"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Join</span>
                </button>
              </form>
            ) : (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>CONFIRMED // YOU ARE ON THE PRIORITY VAULT LIST</span>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Main Footer Links & Sustainability */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-400/10 border border-amber-400/30 flex items-center justify-center">
                <Shield className="w-4 h-4 text-amber-400" />
              </div>
              <span className="font-athletic font-bold text-white tracking-wider text-sm">
                VALIANT // ATELIER 94
              </span>
            </div>
            <p className="text-neutral-400 text-xs font-sans leading-relaxed">
              We create the emotional armor of sport. Built in restricted runs with zero compromises in tactile weight and fit.
            </p>
            <div className="flex items-center gap-2 text-[10px] text-emerald-400 pt-1">
              <Leaf className="w-3.5 h-3.5" />
              <span>100% Recycled Ocean Polymers</span>
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              Bespoke Lab
            </h4>
            <ul className="space-y-1.5 text-neutral-400 text-xs">
              <li><a href="#configurator" className="hover:text-amber-400 transition">3D Jersey Studio</a></li>
              <li><a href="#drops" className="hover:text-amber-400 transition">Limited Drop Archive</a></li>
              <li><a href="#anatomy" className="hover:text-amber-400 transition">Sonic Welded Tech</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Custom Club Contracts</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              Atelier Support
            </h4>
            <ul className="space-y-1.5 text-neutral-400 text-xs">
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert("Prototype Size Guide: True to athletic matchday fit."); }} className="hover:text-amber-400 transition">Match Cut Sizing Guide</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Garment Care & Ironing</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Global Vault Shipping</a></li>
              <li><a href="#" className="hover:text-amber-400 transition">Authenticity Verification</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              Atelier Coordinates
            </h4>
            <p className="text-neutral-400 text-xs font-mono">
              VALIANT ATELIER LAB<br />
              48.8566° N, 2.3522° E<br />
              BATCH RUN // 2026-94
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToTop}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white transition text-[11px]"
              >
                <ArrowUp className="w-3.5 h-3.5 text-amber-400" />
                <span>BACK TO APEX</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-neutral-500">
          <div>
            © 2026 VALIANT KINETIC ATELIER. ALL RIGHTS RESERVED. PROTOTYPE VISUAL INTERACTION DEMO.
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-neutral-400">PRIVACY PROTOCOL</a>
            <a href="#" className="hover:text-neutral-400">TERMS OF THE VAULT</a>
            <a href="#" className="hover:text-neutral-400">ETHICAL THREAD</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
