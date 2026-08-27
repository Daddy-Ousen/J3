# VALIANT // KINETIC ATELIER 94 — The Sacred Thread of Belief

An interactive, animated 3D brand experience built around the emotional weight of a jersey: *belief, hope, passion, excitement, and ritual*.

---

## ⚡ Core Features

- **Live Interactive 3D Configurator Hero**:
  - Full-viewport 3D stage built with **Three.js**, **React Three Fiber (`@react-three/fiber`)**, and **Drei (`@react-three/drei`)**.
  - Dynamic 2D canvas texture generation for real-time player name (`VALIANT`), squad number (`94`), chest sponsor slogans (`BELIEF OVER EVERYTHING`), pattern weaves (*Minimalist*, *Speedlines*, *Heritage Sash*, *Jacquard Hex*), and crest finishes (*Gold*, *Chrome*, *Matte Black*).
  - Studio rim lighting, environment reflections, contact shadows, and OrbitControls with auto-rotation that gracefully pauses upon user drag.
  - Camera angle presets: *Front Chest*, *Back Name & Number*, *Crest Macro*, and *3D Free Orbit*.
- **Adaptive Mobile & Low-Power Fallback**:
  - Automatically detects viewport `< 640px` or `prefers-reduced-motion` and seamlessly swaps the 3D canvas for a lightweight, interactive 2D multi-angle SVG/Canvas carousel with full colorway/name/number reactivity.
- **The Vault Passport & Spec Sheet**:
  - Generates bespoke kit passports with unique serial numbers (`VAL-94-XXXX-PRO`), size selectors, and celebratory confetti animations.
- **Tactile Audio Engine**:
  - Zero-dependency Web Audio API synthesizer delivering acoustic micro-haptic feedback on swatches, clicks, and vault actions.
- **Below-the-Fold Brand Storytelling**:
  - **The Manifesto**: *The Emotional Weight of the Thread* (The 94th Minute, The Sacred Thread, The Tunnel Ritual).
  - **Drop Vault Grid**: Curated limited drops with technical specs, quick-inspect modals, and direct 3D customizer sync.
  - **Interactive Fabric Anatomy**: 4-point exploded schematic highlighting Jacquard ventilation, ultrasonic seams, and silicone crests.
  - **The Ritual Stories**: Community wall and athlete matchday tunnel testimonials.
  - **The Kit Vault Dispatch & Footer**: Early-access newsletter and ethical sustainability credentials.

---

## 🛠 Tech Stack

- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Interactive Effects**: `canvas-confetti`, Web Audio API

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/Daddy-Ousen/J3.git
cd J3

# Install dependencies
npm install

# Run the development server
npm run dev

# Or build and start the production server
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
