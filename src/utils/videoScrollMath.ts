import { clamp01, smoothRange } from './scrollMath';

export interface VideoShrinkState {
  /** 0 when full-screen edge-to-edge, 1 when shrunk cleanly into the page-shell layout */
  shrinkProgress: number;
  /** Scale applied to the framed 16:9 video container (coverScale -> 1) */
  scale: number;
  /** Vertical pixel offset to center the video in the viewport at progress=0 (initialOffsetY -> 0) */
  translateY: number;
  /** Border radius in px (0 -> targetRadius) */
  borderRadius: number;
  /** Full-screen overlaid headline & song title opacity (1 -> 0) */
  heroOverlayOpacity: number;
  /** Full-screen overlaid headline vertical drift in px (0 -> -34) */
  heroOverlayY: number;
  /** Layout-aligned header + playback footer opacity (0 -> 1) */
  framedChromeOpacity: number;
  /** Layout-aligned header + playback footer settle offset in px (18 -> 0) */
  framedChromeY: number;
}

/**
 * Computes the minimum uniform scale required so a framed video container of
 * (targetWidth x targetHeight) covers the entire viewport (viewportWidth x viewportHeight)
 * with a small overscan margin to prevent sub-pixel edge seams.
 */
export function computeCoverScale(
  viewportWidth: number,
  viewportHeight: number,
  targetWidth: number,
  targetHeight: number,
): number {
  const safeTargetW = Math.max(1, targetWidth);
  const safeTargetH = Math.max(1, targetHeight);
  const safeVpW = Math.max(1, viewportWidth);
  const safeVpH = Math.max(1, viewportHeight);

  const scaleX = safeVpW / safeTargetW;
  const scaleY = safeVpH / safeTargetH;
  return Number((Math.max(1, scaleX, scaleY) * 1.02).toFixed(4));
}

/**
 * Pure scroll choreography math for the looping music video:
 * - progress 0.00 -> 0.08: holds full-screen with headline & song name overlaid
 * - progress 0.08 -> 0.84: shrinks smoothly from full-screen into the page layout
 * - progress 0.56 -> 0.90: reveals the framed layout header and playback control bar
 */
export function computeVideoShrinkState(
  rawProgress: number,
  coverScale: number,
  initialOffsetY = 0,
  targetRadius = 24,
): VideoShrinkState {
  const p = clamp01(rawProgress);
  const safeCoverScale = Math.max(1, coverScale);

  const shrinkProgress = smoothRange(p, 0.08, 0.84);
  const scale = Number((safeCoverScale + (1 - safeCoverScale) * shrinkProgress).toFixed(4));
  const translateY = Number((initialOffsetY * (1 - shrinkProgress)).toFixed(2)) || 0;
  const borderRadius = Math.round(targetRadius * shrinkProgress);

  const overlayFade = smoothRange(p, 0.06, 0.44);
  const heroOverlayOpacity = Number((1 - overlayFade).toFixed(4));
  const heroOverlayY = Number((-34 * overlayFade).toFixed(2)) || 0;

  const chromeReveal = smoothRange(p, 0.56, 0.9);
  const framedChromeOpacity = Number(chromeReveal.toFixed(4));
  const framedChromeY = Number((18 * (1 - chromeReveal)).toFixed(2)) || 0;

  return {
    shrinkProgress,
    scale,
    translateY,
    borderRadius,
    heroOverlayOpacity,
    heroOverlayY,
    framedChromeOpacity,
    framedChromeY,
  };
}
