export interface StageTransformState {
  /** 0..1 progress of the dark container expanding from the center cover into the full obsidian section */
  expandProgress: number;
  /** Opacity of the white hero foreground text & bottom bar as the dark stage takes over */
  heroTextOpacity: number;
  /** Vertical drift of the hero title in px */
  heroTitleY: number;
  /** 0..1 progress of the album cover emerging from the left side inside the dark section */
  coverRevealProgress: number;
  /** Horizontal offset percentage (-115% -> 0%) for the album cover sliding in from the left */
  coverTranslateXPercent: number;
  /** Subtle tilt angle (-10deg -> -2deg) as the cover settles on the left */
  coverRotateDeg: number;
  /** Opacity of the dark section editorial statement on the right */
  storyOpacity: number;
  /** Vertical entrance offset (px) for the statement copy */
  storyY: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function smoothRange(progress: number, start: number, end: number): number {
  if (end <= start) return progress >= end ? 1 : 0;
  const t = clamp01((progress - start) / (end - start));
  // Smoothstep cubic easing
  return t * t * (3 - 2 * t);
}

/**
 * Computes deterministic, GPU-friendly transform values for the Hero -> Dark Stage
 * scroll transition:
 * - 0.00 -> 0.45: Dark backdrop expands smoothly from behind the album cover to fill the section
 * - 0.35 -> 0.82: Album cover slides out from the left edge while the signal copy reveals
 */
export function computeStageTransforms(rawProgress: number): StageTransformState {
  const p = clamp01(rawProgress);

  const expandProgress = smoothRange(p, 0.04, 0.46);
  const heroTextOpacity = 1 - smoothRange(p, 0.02, 0.3);
  const heroTitleY = -smoothRange(p, 0, 0.34) * 56 || 0;

  const coverRevealProgress = smoothRange(p, 0.38, 0.78);
  const coverTranslateXPercent = -115 * (1 - coverRevealProgress) || 0;
  const coverRotateDeg = 0;

  const storyOpacity = smoothRange(p, 0.44, 0.8);
  const storyY = (1 - storyOpacity) * 32;

  return {
    expandProgress,
    heroTextOpacity,
    heroTitleY,
    coverRevealProgress,
    coverTranslateXPercent,
    coverRotateDeg,
    storyOpacity,
    storyY,
  };
}
