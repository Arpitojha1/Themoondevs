import { GeometricTexture } from './GeometricTexture';

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-ink text-paper pt-16 sm:pt-24 pb-6 sm:pb-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 texture-grain opacity-30"
      />
      <GeometricTexture variant="footer-eclipse" />

      <div className="page-shell relative">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pb-12 sm:pb-16">
          <h2 className="headline-display text-[clamp(2.2rem,6.5vw,4.25rem)] text-paper">
            Stay in the drift.
          </h2>
          <a
            href="#listen"
            className="inline-flex items-center justify-center self-start sm:self-auto min-h-[48px] rounded-full bg-lime px-8 py-3 text-base font-extrabold text-ink whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
          >
            Listen to Lunar Drift
          </a>
        </div>

        <div className="border-t border-line pt-6 pb-10 sm:pb-14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-mute-dark">
          <p>© 2026 TheMoonDevs. Made with AI and a lot of late nights.</p>
          <a
            href="#top"
            className="inline-flex items-center min-h-[44px] self-start sm:self-auto font-extrabold text-paper transition-colors duration-150 hover:text-lime"
          >
            Back to top
          </a>
        </div>
      </div>

      {/* Full-bleed monumental brand wordmark spanning edge-to-edge */}
      <div className="relative w-full px-3 sm:px-6 overflow-hidden">
        <p className="w-full text-center font-black uppercase tracking-[-0.055em] leading-[0.86] text-[clamp(2.1rem,12vw,12rem)] text-paper select-none whitespace-nowrap">
          THE MOONDEVS
        </p>
      </div>
    </footer>
  );
}
