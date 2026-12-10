import { GeometricTexture } from './GeometricTexture';

interface CreditItem {
  label: string;
  value: string;
}

const LEAD_CREDITS: readonly CreditItem[] = [
  { label: 'Music and production', value: 'TheMoonDevs Studio' },
  { label: 'Vocals', value: 'AI voice, Vesper' },
] as const;

const CRAFT_CREDITS: readonly CreditItem[] = [
  { label: 'Lyrics', value: 'The studio team' },
  { label: 'Cover art and motion', value: 'TheMoonDevs Studio' },
  { label: 'Mix and master', value: 'AI-assisted, 2026' },
] as const;

export function Credits() {
  return (
    <section id="credits" className="bg-soft/60 text-ink py-16 sm:py-24 scroll-mt-6">
      <div className="page-shell">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 sm:mb-14">
          <h2 className="headline-display text-[clamp(2.5rem,8vw,5.25rem)] text-ink">
            Credits
          </h2>
          <p className="text-sm sm:text-base text-mute max-w-[34ch]">
            Every voice, patch, visual frame, and late-night mix pass behind the release.
          </p>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {/* Tier 1: Lead Production & Voice */}
          <div className="md:col-span-6 relative overflow-hidden rounded-[28px] bg-ink text-paper border border-line p-6 sm:p-8 flex flex-col justify-between min-h-[168px] sm:min-h-[196px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-holo"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 texture-grain opacity-30"
            />
            <GeometricTexture variant="credits-dark" />
            <dt className="relative text-xs sm:text-sm font-medium text-mute-dark">
              {LEAD_CREDITS[0].label}
            </dt>
            <dd className="relative mt-6 font-black text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.05] tracking-[-0.03em] text-paper">
              {LEAD_CREDITS[0].value}
            </dd>
          </div>

          <div className="md:col-span-6 relative overflow-hidden rounded-[28px] bg-[#f4f1ff] text-ink border border-[#dfd7ff] p-6 sm:p-8 flex flex-col justify-between min-h-[168px] sm:min-h-[196px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 texture-grain opacity-35"
            />
            <GeometricTexture variant="credits-light" />
            <dt className="relative text-xs sm:text-sm font-medium text-[#5c537a]">
              {LEAD_CREDITS[1].label}
            </dt>
            <dd className="relative mt-6 font-black text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.05] tracking-[-0.03em] text-ink">
              {LEAD_CREDITS[1].value}
            </dd>
          </div>

          {/* Tier 2: Creative & Technical Craft */}
          {CRAFT_CREDITS.map((item, idx) => {
            const surfaceClass =
              idx === 1
                ? 'bg-[#eefcf7] border-[#cceee2]'
                : 'bg-canvas border-soft-line';
            return (
              <div
                key={item.label}
                className={`md:col-span-4 relative overflow-hidden rounded-[24px] border p-5 sm:p-6 flex flex-col justify-between min-h-[126px] ${surfaceClass}`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 texture-grain opacity-25"
                />
                <dt className="relative text-xs sm:text-sm text-mute">
                  {item.label}
                </dt>
                <dd className="relative mt-5 font-extrabold text-lg sm:text-xl leading-tight tracking-[-0.02em] text-ink">
                  {item.value}
                </dd>
              </div>
            );
          })}

          {/* Tier 3: Page Design Attribution */}
          <div className="md:col-span-12 rounded-[20px] bg-canvas border border-soft-line px-6 py-4 sm:px-8 sm:py-5 flex items-baseline justify-between gap-6">
            <dt className="text-xs sm:text-sm text-mute">Page design</dt>
            <dd className="text-sm sm:text-base font-extrabold tracking-[-0.01em] text-ink text-right">
              Arpit Ojha
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
