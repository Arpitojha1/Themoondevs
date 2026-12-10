# Lunar Drift — TheMoonDevs Studio

An interactive one-page music release site for the single **Lunar Drift** by **TheMoonDevs Studio**, built with React, TypeScript, Tailwind CSS v4, Motion, GSAP ScrollTrigger, Lenis, and the Web Audio API.

## What It Does

- **Scroll-Choreographed Hero**: Opens on a crisp white stage with CSS-built rotating holographic crescent cover art behind a difference-blended `"LUNAR / DRIFT"` glitch headline. As you scroll, the dark cover portal expands into an obsidian editorial stage while the upright album cover emerges from the left.
- **Full-Screen-to-Framed Looping Visual Film**: Plays a continuous 16:9 looping music video (`/public/assets/lunar-drift-film.mp4`) full-screen with an upright title overlay, then smoothly shrinks into the centered page layout on scroll via GSAP ScrollTrigger. Includes film play/pause and a sound toggle synced directly to the site's audio engine.
- **Editorial Record Notes & Pressing Matrix**: Presents what the single is about in an asymmetric two-column monograph—pairing sleeve notes and a 2×2 release specification matrix (`Lunar Drift`, `92 BPM`, `03:42`, `2026`) with an interactive three-movement breakdown (`Sound`, `Memory`, `Static`) and a bridge lyric excerpt.
- **Live Browser Vinyl Player & Visualizer**: Generates a real-time 92 BPM, 64-step (~21 second) synth loop (chords, arpeggio, and sub kick) through the Web Audio API, paired with a spinning holographic vinyl disc, play/pause/restart/mute controls, progress bar, and a 40-bar `<canvas>` spectrum visualizer.
- **Credits, Streaming Links & Full-Bleed Footer**: Organizes liner credits into a three-tier visual hierarchy, links out to streaming platforms, and closes with an edge-to-edge obsidian footer with subtracted-circle geometric textures.
- **Smooth Scrolling & Accessibility**: Syncs Lenis smooth scrolling with GSAP ScrollTrigger, includes a custom editorial scrollbar, and respects `prefers-reduced-motion`.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (`Inter Tight` typography, custom SVG grain & subtracted-circle geometric textures)
- **Motion & Scroll**: `motion`, `gsap` (`ScrollTrigger`), `lenis`
- **Audio**: Native Web Audio API (`src/hooks/useAudioLoop.ts` & `src/audio/loopMath.ts`)
- **Icons**: `lucide-react`

## Getting Started

### Prerequisites

- Node.js 20+ and npm

### Install & Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser at:
   ```
   http://localhost:3000
   ```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite dev server on port `3000` (`0.0.0.0`). |
| `npm run build` | Builds the production bundle into `dist/`. |
| `npm run preview` | Serves the production build locally for previewing. |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`). |
| `npm run clean` | Removes build artifacts (`dist/`). |

### Running Unit Tests

The pure math modules for the Web Audio loop, hero scroll choreography, and video shrink transitions are tested with Node's built-in test runner via `tsx`:

```bash
npx tsx --test src/audio/loopMath.test.ts src/utils/scrollMath.test.ts src/utils/videoScrollMath.test.ts
```

## Project Structure

```text
├── public/
│   └── assets/
│       ├── lunar-drift-film.mp4      # Looping visual film
│       └── lunar-drift-poster.jpg    # Video poster frame
├── src/
│   ├── audio/                        # Pure 92 BPM loop & visualizer math + tests
│   ├── components/                   # Hero, Band, VideoShowcase, Statement, Player, Credits, Links, Footer, GeometricTexture, CoverArt
│   ├── context/                      # Shared AudioLoopProvider syncing video & vinyl player
│   ├── hooks/                        # useAudioLoop & useSmoothScroll (Lenis + GSAP)
│   ├── utils/                        # Pure scroll & video shrink transform math + tests
│   ├── App.tsx
│   └── index.css
├── index.html
└── package.json
```

## Customizing Media

- **Use your own audio track**: Pass an `audioSrc` URL (MP3/WAV/OGG) to `useAudioLoop({ audioSrc: '/assets/your-track.mp3' })` inside `src/context/AudioLoopContext.tsx` to replace the built-in live Web Audio preview loop.
- **Swap the looping video**: Replace `public/assets/lunar-drift-film.mp4` and `public/assets/lunar-drift-poster.jpg` with your own 16:9 video and poster image.
