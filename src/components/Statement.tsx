import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { GeometricTexture } from './GeometricTexture';

interface TrackMovement {
  number: string;
  title: string;
  timecode: string;
  statement: string;
  detail: string;
  instrumentation: string;
}

const TRACK_MOVEMENTS: readonly TrackMovement[] = [
  {
    number: '01',
    title: 'Sound',
    timecode: '0:00 — 1:14',
    statement: 'Sound is not a backdrop. It is orbit, pull and return.',
    detail:
      'Opens in near-silence with low-passed minor chords and a steady 92 BPM sub-pulse—establishing the weight of an empty city at 3 AM before the melody enters.',
    instrumentation: 'Low-pass synth pad · Sub kick pulse',
  },
  {
    number: '02',
    title: 'Memory',
    timecode: '1:14 — 2:38',
    statement: 'Memory lives in the loop. Every bar comes back changed.',
    detail:
      'An eight-bar harmonic cycle repeats without ever sounding identical. Detuned arpeggios shift phase across the stereo field while Vesper’s vocal phrases fold backward into the chorus.',
    instrumentation: 'Eight-bar arpeggio · Reversed Vesper vocal chops',
  },
  {
    number: '03',
    title: 'Static',
    timecode: '2:38 — 3:42',
    statement: 'Static is the sound of the signal getting through.',
    detail:
      'Tape air and subtle harmonic distortion rise around the final bars, stripping the mix back until only the bare crescent motif remains suspended in the room.',
    instrumentation: 'Analog tape hiss · Bare harmonic tail',
  },
] as const;

const RECORD_SPECS = [
  {
    label: 'Release',
    primary: 'Lunar Drift',
    secondary: 'Single',
    variant: 'dark' as const,
  },
  {
    label: 'Tempo & Key',
    primary: '92 BPM',
    secondary: 'D Minor',
    variant: 'paper' as const,
  },
  {
    label: 'Runtime',
    primary: '03:42',
    secondary: '0:21 live loop',
    variant: 'paper' as const,
  },
  {
    label: 'Recorded',
    primary: '2026',
    secondary: 'TheMoonDevs Studio',
    variant: 'holo' as const,
  },
] as const;

export function Statement() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="statement"
      data-testid="album-editorial"
      className="relative bg-canvas text-ink py-20 sm:py-28 overflow-x-clip scroll-mt-6"
    >
      <div className="page-shell relative">
        {/* Top architectural title rule */}
        <div className="pb-8 sm:pb-10 border-b border-ink/15 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2 className="headline-display text-[clamp(2.4rem,7vw,4.9rem)] text-ink text-balance">
            What Lunar Drift is about
          </h2>
          <p className="text-sm sm:text-base font-medium text-mute tabular-nums whitespace-nowrap shrink-0">
            Single · 92 BPM · D Minor · 03:42
          </p>
        </div>

        {/* Asymmetric editorial monograph spread — open, readable at a glance, zero hidden cards, zero italics */}
        <div className="pt-10 sm:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left column: Record sleeve essay + compact factual specification ledger */}
          <div className="lg:col-span-5 lg:sticky lg:top-10 space-y-8">
            <p className="text-xl sm:text-2xl font-extrabold leading-[1.24] tracking-[-0.025em] text-ink">
              Written between two and four in the morning—a nocturnal single about how repetition changes the listener before it changes the melody.
            </p>

            <div className="space-y-4 text-sm sm:text-base text-mute leading-[1.68] max-w-[44ch]">
              <p>
                Built around a single eight-bar progression in D minor, Lunar Drift treats electronic synthesis like a night transmission across wet glass. Nothing rushes; every synth voice enters gradually and returns slightly weathered on the next cycle.
              </p>
              <p>
                Paired with Vesper’s restrained vocal textures and a heartbeat-steady 92 BPM pulse, the track moves through three distinct passages—from gravitational calm into drifting memory and finally into open room static.
              </p>
            </div>

            {/* Sculptural 2x2 vinyl pressing specification matrix */}
            <dl
              data-testid="record-specs-grid"
              className="grid grid-cols-2 gap-2.5 sm:gap-3"
            >
              {RECORD_SPECS.map((spec) => {
                const isDark = spec.variant === 'dark';
                const isHolo = spec.variant === 'holo';

                return (
                  <div
                    key={spec.label}
                    className={`relative rounded-[18px] p-4 sm:p-5 overflow-hidden flex flex-col justify-between min-h-[112px] sm:min-h-[122px] ${
                      isDark
                        ? 'bg-ink text-paper'
                        : isHolo
                          ? 'bg-canvas text-ink border border-ink/15'
                          : 'bg-soft text-ink border border-ink/10'
                    }`}
                  >
                    {isDark && (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 texture-grain opacity-35"
                        />
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 120 120"
                          className="pointer-events-none absolute -right-4 -top-4 w-24 h-24 opacity-20"
                        >
                          <defs>
                            <mask id="spec-crescent-cut">
                              <rect width="120" height="120" fill="white" />
                              <circle cx="76" cy="44" r="32" fill="black" />
                            </mask>
                          </defs>
                          <circle cx="58" cy="58" r="42" fill="#f1f0ec" mask="url(#spec-crescent-cut)" />
                          <circle cx="58" cy="58" r="52" fill="none" stroke="#d6ff3d" strokeWidth="1" strokeDasharray="3 5" />
                        </svg>
                      </>
                    )}

                    {isHolo && (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-holo-soft opacity-70"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 texture-grain opacity-40"
                        />
                      </>
                    )}

                    {!isDark && !isHolo && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 texture-paper opacity-65"
                      />
                    )}

                    <dt
                      className={`relative text-[11px] font-bold uppercase tracking-[0.08em] ${
                        isDark ? 'text-mute-dark' : 'text-mute'
                      }`}
                    >
                      {spec.label}
                    </dt>

                    <dd className="relative mt-3">
                      <span
                        className={`block font-black leading-[1.02] tracking-[-0.04em] tabular-nums ${
                          isDark
                            ? 'text-xl sm:text-[1.45rem] text-paper'
                            : 'text-2xl sm:text-[1.7rem] text-ink'
                        }`}
                      >
                        {spec.primary}
                      </span>
                      <span
                        className={`mt-1 block text-xs font-bold leading-snug ${
                          isDark ? 'text-lime' : isHolo ? 'text-ink/75' : 'text-mute'
                        }`}
                      >
                        {spec.secondary}
                      </span>
                    </dd>
                  </div>
                );
              })}
            </dl>

            <div className="pt-1">
              <a
                href="#listen"
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-ink text-paper text-sm sm:text-base font-extrabold transition-colors hover:bg-lime hover:text-ink"
              >
                <span>Hear the 92 BPM preview</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Open 3-movement song anatomy + dark lyric excerpt plate */}
          <div className="lg:col-span-7 space-y-10">
            <div className="border-t border-ink/15">
              {TRACK_MOVEMENTS.map((movement, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <article
                    key={movement.title}
                    data-testid={`movement-row-${idx}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`group py-7 sm:py-9 px-4 sm:px-6 -mx-4 sm:-mx-6 border-b border-ink/15 transition-colors duration-150 cursor-pointer ${
                      isActive ? 'bg-soft' : 'hover:bg-soft/60'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                      <div className="flex items-baseline gap-4 sm:gap-5">
                        <span
                          className={`text-sm font-extrabold tabular-nums transition-colors ${
                            isActive ? 'text-ink' : 'text-mute'
                          }`}
                        >
                          {movement.number}
                        </span>
                        <h3 className="headline-display not-italic text-[clamp(2rem,5vw,3.35rem)] text-ink">
                          {movement.title}
                        </h3>
                      </div>

                      <span className="text-xs sm:text-sm font-bold text-mute tabular-nums">
                        {movement.timecode}
                      </span>
                    </div>

                    <div className="mt-4 sm:pl-9 space-y-3">
                      <p className="text-base sm:text-lg font-extrabold leading-[1.35] tracking-[-0.015em] text-ink">
                        {movement.statement}
                      </p>
                      <p className="text-sm sm:text-base text-mute leading-[1.6] max-w-[54ch]">
                        {movement.detail}
                      </p>
                      <p className="pt-1 text-xs sm:text-sm font-medium text-ink/70">
                        {movement.instrumentation}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Selected Lyric Excerpt Plate — grounded editorial centerpiece, upright typography */}
            <figure className="relative rounded-[24px] bg-ink text-paper p-7 sm:p-10 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 texture-grain opacity-30"
              />
              <GeometricTexture variant="credits-dark" />

              <blockquote className="relative space-y-2 text-xl sm:text-2xl md:text-[1.7rem] font-extrabold leading-[1.28] tracking-[-0.02em] text-paper max-w-[30ch]">
                <p>Two past midnight on the glass,</p>
                <p>Every signal leaves a trace.</p>
                <p className="text-lime">Hold the orbit as it turns—</p>
                <p>Nothing leaves the same place.</p>
              </blockquote>

              <figcaption className="relative mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-mute-dark">
                <span>Bridge excerpt · Lunar Drift</span>
                <span>Vocals by Vesper · Lyrics by TheMoonDevs Studio</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
