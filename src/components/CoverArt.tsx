import { GeometricTexture } from './GeometricTexture';

interface CoverArtProps {
  className?: string;
  showCaption?: boolean;
  decorative?: boolean;
}

export function CoverArt({
  className = '',
  showCaption = true,
  decorative = false,
}: CoverArtProps) {
  return (
    <div
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={
        decorative
          ? undefined
          : 'Lunar Drift single cover art showing a textured holographic crescent moon in a dark night sky with stars'
      }
      className={`cover-sky relative aspect-square rounded-[28px] overflow-hidden border border-white/10 ${className}`}
    >
      {/* Textured rotating crescent moon — crisp edge, no outer glow */}
      <div
        className="absolute inset-[16%] rounded-full overflow-hidden"
        aria-hidden="true"
      >
        <div className="moon-conic absolute inset-0 rounded-full" />
        <div className="moon-cutout absolute inset-0 rounded-full" />
      </div>

      {/* Etched subtracted-circle lunar geometry & orbital precision lines */}
      <GeometricTexture variant="cover-etch" />

      {/* Noticeable tactile sleeve grain + subtle print weave over the entire album cover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 texture-grain opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 mix-blend-soft-light bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.08)_0px,rgba(255,255,255,0.08)_1px,transparent_1px,transparent_3px)]"
      />

      {showCaption && (
        <p className="relative z-10 absolute bottom-4 left-5 sm:bottom-5 sm:left-6 text-xs sm:text-sm font-medium text-paper/85 tracking-[-0.01em]">
          Lunar Drift, single
        </p>
      )}
    </div>
  );
}
