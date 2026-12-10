import { useRef } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { computeStageTransforms } from '../utils/scrollMath';
import { CoverArt } from './CoverArt';
import { GeometricTexture } from './GeometricTexture';

export function Hero() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (stageRef.current) {
      stageRef.current.dataset.scrollProgress = latest.toFixed(2);
    }
  });

  // GPU-composited scroll transforms derived from pure computeStageTransforms
  const darkExpandScale = useTransform(scrollYProgress, (p) => {
    const { expandProgress } = computeStageTransforms(p);
    return 1 + expandProgress * 3.8;
  });

  const darkExpandRadius = useTransform(scrollYProgress, (p) => {
    const { expandProgress } = computeStageTransforms(p);
    return `${Math.round(28 * (1 - expandProgress))}px`;
  });

  const heroForegroundOpacity = useTransform(
    scrollYProgress,
    (p) => computeStageTransforms(p).heroTextOpacity,
  );

  const heroTitleY = useTransform(
    scrollYProgress,
    (p) => computeStageTransforms(p).heroTitleY,
  );

  const heroCoverOpacity = useTransform(scrollYProgress, (p) => {
    const { expandProgress } = computeStageTransforms(p);
    return Math.max(0, 1 - expandProgress * 1.4);
  });

  const leftCoverX = useTransform(
    scrollYProgress,
    (p) => `${computeStageTransforms(p).coverTranslateXPercent}%`,
  );

  const leftCoverOpacity = useTransform(
    scrollYProgress,
    (p) => computeStageTransforms(p).coverRevealProgress,
  );

  const storyOpacity = useTransform(
    scrollYProgress,
    (p) => computeStageTransforms(p).storyOpacity,
  );

  const storyY = useTransform(
    scrollYProgress,
    (p) => computeStageTransforms(p).storyY,
  );

  if (prefersReducedMotion) {
    return (
      <>
        <section id="top" className="bg-canvas text-ink pt-5 pb-12 sm:pt-7 sm:pb-16">
          <div className="page-shell">
            <HeroTopBar />
            <div className="relative flex items-center justify-center py-6 sm:py-8">
              <CoverArt className="w-full max-w-[min(78vw,430px)]" />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center mix-blend-difference">
                <HeroTitle />
              </div>
            </div>
            <HeroBottomBar />
          </div>
        </section>

        <section id="signal" className="px-2 sm:px-4 pb-6 bg-canvas">
          <div className="bg-ink text-paper rounded-[32px] sm:rounded-[40px] py-16 sm:py-24 overflow-hidden relative">
            <GeometricTexture variant="dark-orbit" />
            <div className="page-shell relative grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
              <div className="lg:col-span-5 flex justify-center lg:justify-start">
                <CoverArt className="w-full max-w-[340px] sm:max-w-[400px]" />
              </div>
              <div className="lg:col-span-7">
                <SignalEditorial />
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <div
      ref={stageRef}
      id="top"
      data-testid="hero-scroll-stage"
      data-scroll-progress="0.00"
      className="relative h-[220vh] sm:h-[235vh] bg-canvas"
    >
      <div className="sticky top-0 h-[100dvh] w-full p-2 sm:p-4 flex flex-col">
        <div className="relative flex-1 w-full rounded-[28px] sm:rounded-[38px] bg-canvas overflow-hidden border border-soft-line/80 flex flex-col justify-between">
          <GeometricTexture variant="hero-light" />

          {/* LAYER 1: White Hero Top Bar */}
          <motion.div
            style={{ opacity: heroForegroundOpacity }}
            className="relative z-20 pt-3 sm:pt-5"
          >
            <div className="page-shell">
              <HeroTopBar />
            </div>
          </motion.div>

          {/* LAYER 2: Center Hero Stage — White surround + dark expanding cover portal behind the title */}
          <div className="relative flex-1 flex items-center justify-center px-4">
            <motion.div
              aria-hidden="true"
              data-testid="expanding-dark-portal"
              style={{
                scale: darkExpandScale,
                borderRadius: darkExpandRadius,
              }}
              className="pointer-events-none absolute w-[min(74vw,400px)] sm:w-[min(46vh,420px)] aspect-square bg-ink will-change-transform"
            />

            <motion.div
              style={{ opacity: heroCoverOpacity }}
              className="relative w-[min(74vw,400px)] sm:w-[min(46vh,420px)]"
            >
              <CoverArt className="w-full" />
            </motion.div>

            <motion.div
              style={{
                opacity: heroForegroundOpacity,
                y: heroTitleY,
              }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center mix-blend-difference will-change-transform"
            >
              <HeroTitle />
            </motion.div>
          </div>

          {/* LAYER 3: White Hero Bottom Bar */}
          <motion.div
            style={{ opacity: heroForegroundOpacity }}
            className="relative z-20 pb-5 sm:pb-8"
          >
            <div className="page-shell">
              <HeroBottomBar />
            </div>
          </motion.div>

          {/* LAYER 4: Expanded Obsidian Next Section — Upright album cover slides in from the left, no glow, no tilt */}
          <motion.section
            id="signal"
            aria-label="About Lunar Drift"
            style={{ opacity: storyOpacity }}
            className="pointer-events-none absolute inset-0 z-30 flex items-center overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 texture-grain opacity-25"
            />
            <GeometricTexture variant="dark-orbit" />

            <div className="page-shell relative w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-10 lg:gap-12 py-8">
              <motion.div
                data-testid="emerging-left-cover"
                style={{
                  x: leftCoverX,
                  opacity: leftCoverOpacity,
                }}
                className="lg:col-span-5 flex justify-center lg:justify-start will-change-transform"
              >
                <div className="relative p-[3px] rounded-[31px] bg-holo">
                  <CoverArt
                    decorative
                    className="w-[min(56vw,240px)] sm:w-[min(44vw,340px)] lg:w-[min(34vw,390px)] rounded-[28px] border-0"
                  />
                </div>
              </motion.div>

              <motion.div
                style={{ y: storyY }}
                className="lg:col-span-7 pointer-events-auto will-change-transform"
              >
                <SignalEditorial />
              </motion.div>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}

function HeroTopBar() {
  return (
    <header className="flex items-center justify-between gap-4">
      <a
        href="#top"
        className="text-lg sm:text-xl font-extrabold tracking-[-0.03em] text-ink whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center"
      >
        TheMoonDevs
      </a>

      <nav
        aria-label="Page sections"
        className="hidden md:flex items-center gap-7 text-sm font-medium text-mute"
      >
        <a href="#film" className="hover:text-ink transition-colors whitespace-nowrap">
          Film
        </a>
        <a href="#statement" className="hover:text-ink transition-colors whitespace-nowrap">
          Story
        </a>
        <a href="#listen" className="hover:text-ink transition-colors whitespace-nowrap">
          Listen
        </a>
        <a href="#credits" className="hover:text-ink transition-colors whitespace-nowrap">
          Credits
        </a>
        <a href="#platforms" className="hover:text-ink transition-colors whitespace-nowrap">
          Platforms
        </a>
      </nav>

      <div className="inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-1.5 text-ink text-xs sm:text-sm font-extrabold tracking-normal whitespace-nowrap shrink-0">
        <span className="h-2 w-2 rounded-full bg-ink pulse-dot" aria-hidden="true" />
        <span>Out now</span>
      </div>
    </header>
  );
}

function HeroTitle() {
  return (
    <h1 className="headline-display pointer-events-none select-none flex flex-col items-center justify-center text-center text-white text-[clamp(4.1rem,21vw,14rem)]">
      <span className="block">LUNAR</span>
      <span className="relative block">
        <span>DRIFT</span>
        <span
          aria-hidden="true"
          className="drift-glitch-slice absolute inset-0 block"
        >
          DRIFT
        </span>
      </span>
    </h1>
  );
}

function HeroBottomBar() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <p className="font-extrabold text-[1.35rem] sm:text-[1.65rem] leading-[1.12] tracking-[-0.03em] text-ink max-w-[24ch]">
        A song for the hours after midnight.
      </p>

      <div className="flex items-center gap-3 self-start sm:self-auto">
        <a
          href="#listen"
          className="inline-flex items-center justify-center min-h-[48px] rounded-full bg-lime px-7 py-3 text-base font-extrabold tracking-normal text-ink whitespace-nowrap shrink-0 transition-transform duration-150 ease-out hover:scale-[1.03] active:scale-[0.97]"
        >
          Play the single
        </a>
      </div>
    </div>
  );
}

function SignalEditorial() {
  return (
    <div className="text-left">
      <h2 className="headline-display text-[clamp(2.35rem,8vw,5.75rem)] text-paper">
        <span className="block">It is not a song.</span>
        <span className="block text-lime">It is a signal.</span>
      </h2>

      <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-mute-dark max-w-[44ch] leading-relaxed">
        Built in the quiet hours after midnight. Holographic pads, a 92 BPM pulse, and a loop that returns changed on every bar.
      </p>

      <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
        <a
          href="#listen"
          className="inline-flex items-center justify-center min-h-[46px] rounded-full bg-lime px-6 py-2.5 text-sm sm:text-base font-extrabold text-ink transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
        >
          Hear the preview loop
        </a>
        <a
          href="#statement"
          className="inline-flex items-center justify-center min-h-[46px] rounded-full border border-white/20 px-6 py-2.5 text-sm sm:text-base font-extrabold text-paper transition-colors duration-150 hover:border-cyan hover:text-cyan"
        >
          Read the notes
        </a>
      </div>
    </div>
  );
}
