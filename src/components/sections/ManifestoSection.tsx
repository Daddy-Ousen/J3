"use client";

import React from "react";
import { soundEffects } from "../ui/SoundEffects";
import {
  Flame,
  Shield,
  HeartHandshake,
  Sparkles,
  Volume2,
  Clock,
  Radio,
} from "lucide-react";
import { motion } from "framer-motion";

const MANIFESTO_PILLARS = [
  {
    num: "01",
    title: "THE 94TH MINUTE",
    subtitle: "Belief Over Probability",
    description:
      "When the stoppage time board illuminates and lungs burn with exhaustion, a jersey ceases to be apparel. It becomes a talisman. You don't take it off when you're down; you pull the crest tighter against your chest.",
    icon: Flame,
    tag: "RESILIENCE",
  },
  {
    num: "02",
    title: "THE SACRED THREAD",
    subtitle: "Continuum of Generations",
    description:
      "A jersey connects the 8-year-old child in the nosebleeds to the legend who scored in 1994. It is passed down through fathers, mothers, siblings, and strangers who embrace like family after a 90th-minute volley.",
    icon: HeartHandshake,
    tag: "HERITAGE",
  },
  {
    num: "03",
    title: "THE TUNNEL RITUAL",
    subtitle: "The Silence Before the Roar",
    description:
      "In the darkness of the stadium tunnel, fingertips trace the embossed silicon crest. The heartbeat syncs with sixty thousand voices singing outside. Putting on the shirt is the threshold where individuals become immortal.",
    icon: Shield,
    tag: "SANCTUARY",
  },
];

export function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="relative w-full py-24 sm:py-32 bg-[#07080b] border-t border-white/5 overflow-hidden"
    >
      {/* Background Radial Light */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-rose-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-6 bg-amber-400 rounded-full" />
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-400">
              PHILOSOPHY // MANIFESTO
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white font-athletic uppercase tracking-tight leading-tight">
            THE EMOTIONAL WEIGHT OF THE <span className="text-amber-400">THREAD</span>
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 font-sans leading-relaxed">
            You never merely purchase a jersey. You make a covenant with hope.
            In an era of disposable sportswear, Valiant constructs matchday armor engineered to carry the tears, triumphs, and eternal memories of sport.
          </p>
        </div>

        {/* Big Editorial Quote Card */}
        <div className="relative rounded-3xl glass-panel p-8 sm:p-12 border border-white/10 mb-16 overflow-hidden">
          <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none font-athletic text-[180px] font-black text-white">
            BELIEF
          </div>

          <div className="relative z-10 space-y-6 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
              <Radio className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>THE MATCHDAY OATH</span>
            </div>

            <blockquote className="text-xl sm:text-2xl lg:text-3xl font-medium text-white tracking-tight leading-snug">
              “When you pull this shirt over your shoulders, you leave the doubt behind. You become part of something that will echo long after the final whistle.”
            </blockquote>

            <div className="flex items-center gap-4 pt-2">
              <div className="w-10 h-10 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center font-bold text-amber-400 font-mono text-xs">
                VA
              </div>
              <div>
                <div className="text-xs font-bold text-white font-mono uppercase">
                  Valiant Design Atelier
                </div>
                <div className="text-[11px] text-neutral-400 font-mono">
                  Crafting the Sacred Thread since 1994
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Sensory Manifesto Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {MANIFESTO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.num}
                className="group relative rounded-2xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/10 hover:border-amber-400/30 p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black font-mono text-neutral-700 group-hover:text-amber-400/80 transition">
                      {pillar.num}
                    </span>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-300">
                      {pillar.tag}
                    </span>
                  </div>

                  <div className="p-3 w-fit rounded-xl bg-amber-400/10 border border-amber-400/20 text-amber-400">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white font-athletic uppercase tracking-wide">
                      {pillar.title}
                    </h3>
                    <p className="text-xs font-mono text-amber-400/90 mt-0.5">
                      {pillar.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-neutral-500">
                  <span>ATELIER ARCHIVE</span>
                  <span className="text-neutral-400 group-hover:text-white transition">
                    EXPLORE PILLAR →
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
