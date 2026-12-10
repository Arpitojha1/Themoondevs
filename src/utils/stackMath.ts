export interface StackCardSpec {
  /** Final resting vertical offset (px) inside the pinned stage so earlier cards peek cleanly at the top */
  restingY: number;
  /** Final scale once subsequent cards have landed on top of this card */
  coveredScale: number;
  /** Starting vertical offset (px) above the stack before falling onto the previous card */
  entryFromY: number;
  /** Starting scale (>1) giving a tactile drop-in perspective as each card falls */
  entryFromScale: number;
}

/**
 * Pure layout math for the GSAP ScrollTrigger falling-stack deck.
 * Card 0 sits as the base card; cards 1..N-1 fall from above onto the previous cards
 * while covered cards subtly scale back and peek cleanly above with a staggered lip.
 */
export function computeStackCardSpec(index: number, total: number): StackCardSpec {
  const safeTotal = Math.max(1, total);
  const clampedIdx = Math.max(0, Math.min(safeTotal - 1, index));
  const cardsAbove = safeTotal - 1 - clampedIdx;

  return {
    restingY: clampedIdx * 22,
    coveredScale: Number((1 - cardsAbove * 0.045).toFixed(3)),
    entryFromY: clampedIdx === 0 ? 0 : -56,
    entryFromScale: clampedIdx === 0 ? 1 : 1.05,
  };
}
