"use client";

import React, { useState } from "react";
import { ProductItem, JerseyConfig } from "@/types/jersey";
import { ProductModal } from "../ui/ProductModal";
import { soundEffects } from "../ui/SoundEffects";
import { COLORWAYS } from "../configurator/ColorSwatchPicker";
import {
  Sparkles,
  Shield,
  ArrowUpRight,
  Eye,
  Sliders,
  CheckCircle2,
} from "lucide-react";

export const PRODUCTS: ProductItem[] = [
  {
    id: "drop-01",
    title: "Matchday Elite Authentic 24/25",
    edition: "EDITION 01",
    price: "$145",
    tagline: "The exact matchday armor worn under the European floodlights.",
    category: "AUTHENTIC MATCH",
    image: "https://picsum.photos/seed/jersey1/600/700",
    badge: "MATCHDAY SPEC",
    colorways: [
      { name: "Obsidian Gold", hex: "#0d0f14" },
      { name: "Cyber Volt", hex: "#111827" },
      { name: "Bloodline", hex: "#881337" },
    ],
    specs: [
      "Sonic-welded bonded collar tape",
      "Jacquard 3D underarm ventilation channels",
      "3D Silicone high-definition crest badge",
      "100% Recycled post-consumer ocean plastic yarn",
    ],
    fabricStory:
      "Engineered to withstand 120 minutes of intense physical pressure with zero cling. Weighing only 138 grams, the Elite Authentic provides featherweight aerodynamic motion.",
    inStock: true,
    limitedCount: 500,
  },
  {
    id: "drop-02",
    title: "Nocturnal Stealth Pitch Jacket",
    edition: "EDITION 02",
    price: "$185",
    tagline: "Tactical weather-shield designed for pre-match tunnel walks.",
    category: "OUTERWEAR",
    image: "https://picsum.photos/seed/jersey2/600/700",
    badge: "WEATHER-SHIELD",
    colorways: [
      { name: "Matte Anthracite", hex: "#181a20" },
      { name: "Cyber Shadow", hex: "#090a0d" },
    ],
    specs: [
      "10K/10K Hydrophobic breathable membrane",
      "Reflective iridescent Atelier micro-monogram",
      "Magnetic collar snap enclosure",
      "Concealed tactical media pocket",
    ],
    fabricStory:
      "Crafted for cold stadium concourses and nocturnal street culture. The Stealth Shell seals out rain while channeling body heat into micro-ventilation grids.",
    inStock: true,
    limitedCount: 300,
  },
  {
    id: "drop-03",
    title: "1994 Remastered Archive Kit",
    edition: "ARCHIVE 94",
    price: "$160",
    tagline: "Heavyweight heirloom jacquard honoring the 94th minute header.",
    category: "HERITAGE VAULT",
    image: "https://picsum.photos/seed/jersey3/600/700",
    badge: "HEIRLOOM ARCHIVE",
    colorways: [
      { name: "Classic Obsidian", hex: "#0a0c10" },
      { name: "Glacial Frost", hex: "#e2e8f0" },
      { name: "Verdant Pitch", hex: "#064e3b" },
    ],
    specs: [
      "280 GSM heavyweight organic cotton-jacquard",
      "Embroidered satin-stitch heritage crest",
      "Ribbed vintage polo collar with brass button",
      "Hand-numbered authentic woven hem label",
    ],
    fabricStory:
      "A tribute to the golden era of counter-attacks. Remastered with modern sustainable fibers while preserving the tactile weight and timeless drape of the original 1994 prototype.",
    inStock: true,
    limitedCount: 250,
  },
  {
    id: "drop-04",
    title: "Aura Pro Compression Longsleeve",
    edition: "EDITION 04",
    price: "$110",
    tagline: "Microfiber compression layer for dawn training drills.",
    category: "PERFORMANCE LAB",
    image: "https://picsum.photos/seed/jersey4/600/700",
    badge: "PRO LAB",
    colorways: [
      { name: "Titanium Slate", hex: "#1e293b" },
      { name: "Volt Carbon", hex: "#0f172a" },
    ],
    specs: [
      "4-way elastic muscle alignment mapping",
      "Thermal regulation moisture channel matrix",
      "Thumbhole contour cuffs",
      "Anti-odor silver ion thread integration",
    ],
    fabricStory:
      "Form-fitting secondary skin providing targeted compression to major muscle groups during explosive sprints and high-intensity matchday preparation.",
    inStock: true,
    limitedCount: 400,
  },
];

interface ProductGridSectionProps {
  onCustomizeItem: (colorwayId: string) => void;
}

export function ProductGridSection({ onCustomizeItem }: ProductGridSectionProps) {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [filter, setFilter] = useState<string>("ALL");

  const categories = ["ALL", "AUTHENTIC MATCH", "HERITAGE VAULT", "OUTERWEAR", "PERFORMANCE LAB"];

  const filteredProducts =
    filter === "ALL"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === filter);

  return (
    <section
      id="drops"
      className="relative w-full py-24 bg-[#07080b] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-6 bg-amber-400 rounded-full" />
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-amber-400">
                CURATED COLLECTIONS // THE VAULT
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white font-athletic uppercase tracking-tight">
              LIMITED MATCHDAY <span className="text-amber-400">DROPS</span>
            </h2>

            <p className="text-xs sm:text-sm text-neutral-400 font-mono">
              Every drop is individually numbered, hand-finished, and crafted in restricted quantities.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundEffects.playClick(500);
                  setFilter(cat);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition ${
                  filter === cat
                    ? "bg-amber-400 text-black font-bold shadow"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              className="group relative rounded-2xl glass-panel-subtle hover:glass-panel border border-white/10 hover:border-amber-400/40 p-4 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Top Badge & Number */}
                <div className="flex items-center justify-between mb-3 text-[10px] font-mono">
                  <span className="px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/20">
                    {prod.badge}
                  </span>
                  <span className="text-neutral-500">
                    {prod.edition}
                  </span>
                </div>

                {/* Jersey Card Mockup / Graphic Display */}
                <div
                  onClick={() => {
                    soundEffects.playClick(550);
                    setSelectedProduct(prod);
                  }}
                  className="relative w-full h-56 rounded-xl bg-gradient-to-b from-white/5 to-black/60 border border-white/5 flex flex-col items-center justify-center p-4 cursor-pointer group-hover:border-amber-400/30 transition overflow-hidden"
                >
                  <div
                    className="w-20 h-24 rounded-2xl border-2 flex flex-col items-center justify-center shadow-xl group-hover:scale-105 transition-transform"
                    style={{
                      backgroundColor: prod.colorways[0]?.hex || "#111827",
                      borderColor: "#fbbf24",
                    }}
                  >
                    <Shield className="w-6 h-6 text-amber-400" />
                    <span className="text-[9px] font-mono font-bold text-white mt-1">
                      {prod.edition.split(" ")[0]}
                    </span>
                  </div>

                  {/* Hover Quick View overlay */}
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2 transition duration-200">
                    <span className="px-3 py-1.5 rounded-lg bg-white/20 text-white font-mono text-xs flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      Inspect Spec
                    </span>
                  </div>
                </div>

                {/* Title & Tagline */}
                <div className="mt-4 space-y-1">
                  <span className="text-[10px] font-mono text-neutral-400 uppercase">
                    {prod.category}
                  </span>
                  <h3 className="text-base font-bold text-white font-athletic tracking-wide line-clamp-1 group-hover:text-amber-400 transition">
                    {prod.title}
                  </h3>
                  <p className="text-xs text-neutral-400 line-clamp-2 leading-snug">
                    {prod.tagline}
                  </p>
                </div>
              </div>

              {/* Card Footer: Price & Actions */}
              <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-base font-bold text-white font-mono">{prod.price}</span>
                  <span className="text-[10px] text-neutral-500 block font-mono">500 PROTOTYPES</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {/* Quick Customize in 3D Button */}
                  <a
                    href="#configurator"
                    onClick={() => {
                      soundEffects.playClick(680);
                      onCustomizeItem(
                        prod.id === "drop-01"
                          ? "obsidian-gold"
                          : prod.id === "drop-02"
                          ? "cyber-volt"
                          : prod.id === "drop-03"
                          ? "bloodline-crimson"
                          : "alpine-frost"
                      );
                    }}
                    title="Load into 3D Studio"
                    className="p-2 rounded-lg bg-amber-400/10 hover:bg-amber-400 text-amber-400 hover:text-black border border-amber-400/30 transition flex items-center justify-center"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                  </a>

                  {/* Open Modal Button */}
                  <button
                    type="button"
                    onClick={() => {
                      soundEffects.playClick(550);
                      setSelectedProduct(prod);
                    }}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white border border-white/10 transition flex items-center justify-center"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Product Inspection Modal */}
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onCustomizeIn3D={(prod) => {
            onCustomizeItem(
              prod.id === "drop-01"
                ? "obsidian-gold"
                : prod.id === "drop-02"
                ? "cyber-volt"
                : prod.id === "drop-03"
                ? "bloodline-crimson"
                : "alpine-frost"
            );
            window.location.hash = "#configurator";
          }}
        />

      </div>
    </section>
  );
}
