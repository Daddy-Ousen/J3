"use client";

import React from "react";
import { soundEffects } from "../ui/SoundEffects";
import {
  Quote,
  Flame,
  Star,
  Sparkles,
  Shield,
  Radio,
} from "lucide-react";

const STORIES = [
  {
    id: "story-1",
    author: "Mateo R.",
    role: "Season Ticket Holder // South Stand",
    clubTag: "SECTOR 12",
    quote:
      "When my grandfather gave me his 1994 jersey, he didn't hand me a piece of clothing. He handed me every freezing December night, every penalty shootout heartbreak, and every comeback we ever believed in.",
    image: "https://picsum.photos/seed/story1/400/400",
    minute: "94' COMEOVER",
  },
  {
    id: "story-2",
    author: "Elena V.",
    role: "Academy Captain // U21 Division",
    clubTag: "PITCH LAB",
    quote:
      "Standing in the tunnel before a final, your hands shake. Then you look down at the crest on your chest. You remember that sixty people in the design room spent 8 months ensuring this shirt wouldn't fail your sprint. You feel invincible.",
    image: "https://picsum.photos/seed/story2/400/400",
    minute: "00' TUNNEL OATH",
  },
  {
    id: "story-3",
    author: "Kenji T.",
    role: "Kit Archivist & Curator // Tokyo",
    clubTag: "VAULT COLLECTOR",
    quote:
      "A great jersey has gravitational pull. You can hang it on a concrete wall in an art gallery, and it will still command the room like a renaissance sculpture.",
    image: "https://picsum.photos/seed/story3/400/400",
    minute: "PERPETUAL BELIEF",
  },
];

export function RitualStoriesSection() {
  return (
    <section
      id="stories"
      className="relative w-full py-24 bg-[#07080b] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-6 bg-amber-400 rounded-full" />
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-400">
                VOICES // THE CONTINUUM
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white font-athletic uppercase tracking-tight">
              STORIES FROM THE <span className="text-amber-400">CONCRETE</span>
            </h2>

            <p className="text-xs sm:text-sm text-neutral-400 font-mono">
              The rituals, superstitions, and emotional bonds forged inside the stadium turn fabric into history.
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-neutral-300">
            <Radio className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>COMMUNITY VAULT // 12,400+ STORIES</span>
          </div>
        </div>

        {/* Story Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {STORIES.map((story) => (
            <div
              key={story.id}
              className="relative rounded-3xl glass-panel p-6 sm:p-8 border border-white/10 hover:border-amber-400/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-amber-400/10 text-amber-400">
                    <Quote className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-amber-400">
                    {story.minute}
                  </span>
                </div>

                <p className="text-sm text-neutral-200 font-sans leading-relaxed italic">
                  “{story.quote}”
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white font-mono uppercase">
                    {story.author}
                  </div>
                  <div className="text-[11px] text-neutral-400 font-mono">
                    {story.role}
                  </div>
                </div>

                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-400">
                  {story.clubTag}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Banner CTA to share ritual */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-amber-400/10 via-white/5 to-cyan-400/10 border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-white font-athletic uppercase">
              Submit Your Matchday Story to the Archive
            </h4>
            <p className="text-xs text-neutral-400 font-mono">
              Selected narratives are embroidered inside the collar tape of upcoming capsule releases.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEffects.playClick(600);
              alert("Valiant Community Archive: Story submission portal opened (prototype demo).");
            }}
            className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-athletic font-bold text-xs uppercase tracking-wider transition shadow"
          >
            Submit Story →
          </button>
        </div>

      </div>
    </section>
  );
}
