import { useEffect, useRef } from 'react';
import { RotateCcw, Volume2, VolumeX } from 'lucide-react';
import {
  VISUALIZER_BAR_COUNT,
  computeIdleBarHeight,
  sampleVisualizerBarHeights,
} from '../audio/loopMath';
import { useSharedAudioLoop } from '../context/AudioLoopContext';
import { GeometricTexture } from './GeometricTexture';

const SPECTRUM_PALETTE = [
  '#ff5fa2',
  '#ff9a4d',
  '#d6ff3d',
  '#4df2c5',
  '#4dd7ff',
  '#b36bff',
] as const;

export function Player() {
  const {
    isPlaying,
    isMuted,
    currentTimeLabel,
    durationLabel,
    togglePlay,
    toggleMute,
    restart,
    getAnalyser,
    getProgress,
  } = useSharedAudioLoop();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const isPlayingRef = useRef(isPlaying);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
    };
    motionQuery.addEventListener('change', handleMotionChange);

    let width = canvas.clientWidth || 300;
    const height = 104;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || 300;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(canvas);

    let freqData: Uint8Array<ArrayBuffer> | null = null;
    let rafId = 0;

    const draw = (nowMs: number) => {
      const timeSec = nowMs / 1000;
      ctx.clearRect(0, 0, width, height);

      const analyser = getAnalyser();
      const playing = isPlayingRef.current;

      if (playing && analyser) {
        if (!freqData || freqData.length !== analyser.frequencyBinCount) {
          freqData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
        }
        analyser.getByteFrequencyData(freqData);
      }

      const barCount = VISUALIZER_BAR_COUNT;
      const slotWidth = width / barCount;
      const barWidth = Math.max(2, Math.min(5.5, slotWidth * 0.46));
      const radius = barWidth / 2;
      const midY = height / 2;

      const activeHeights =
        playing && freqData && freqData.length > 0
          ? sampleVisualizerBarHeights(freqData, barCount, height)
          : null;

      const grad = ctx.createLinearGradient(0, 0, width, 0);
      SPECTRUM_PALETTE.forEach((color, idx) => {
        grad.addColorStop(idx / (SPECTRUM_PALETTE.length - 1), color);
      });

      for (let i = 0; i < barCount; i++) {
        const barHeight = activeHeights
          ? activeHeights[i]
          : computeIdleBarHeight(i, timeSec, height, reducedMotion);

        const x = i * slotWidth + (slotWidth - barWidth) / 2;
        const y = midY - barHeight / 2;

        ctx.fillStyle = playing ? grad : i % 2 === 0 ? '#0d0d0d' : '#a1a1aa';
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, radius);
        ctx.fill();
      }

      if (progressBarRef.current) {
        const progress = getProgress();
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [getAnalyser, getProgress]);

  return (
    <section
      id="listen"
      className="bg-canvas text-ink py-16 sm:py-24 scroll-mt-6"
    >
      <div className="page-shell">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 sm:mb-12">
          <h2 className="headline-display text-[clamp(2.5rem,8vw,5.25rem)] text-ink">
            Press play
          </h2>
          <p className="text-sm sm:text-base text-mute max-w-[38ch] leading-relaxed">
            Preview the single live in your browser. Spin the disc and hear the loop react in real time.
          </p>
        </div>

        <div
          data-testid="player-card"
          data-playing={isPlaying ? 'true' : 'false'}
          className="rounded-[32px] bg-soft border border-soft-line p-5 sm:p-8 lg:p-10 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-holo-soft opacity-65"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 texture-grain opacity-45"
          />
          <GeometricTexture variant="player-deck" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            <div className="lg:col-span-4 flex justify-center">
              <div
                data-testid="vinyl-disc"
                data-spinning={isPlaying ? 'true' : 'false'}
                aria-hidden="true"
                className="vinyl-disc w-[168px] h-[168px] sm:w-[200px] sm:h-[200px] rounded-full flex items-center justify-center border-[5px] border-white"
              >
                <div className="w-[58px] h-[58px] rounded-full bg-ink flex items-center justify-center">
                  <div className="w-3.5 h-3.5 rounded-full bg-canvas" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                <div className="text-center sm:text-left">
                  <h3 className="font-black text-3xl sm:text-4xl leading-none tracking-[-0.04em] text-ink">
                    Lunar Drift
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base font-medium text-mute">
                    TheMoonDevs Studio
                  </p>
                </div>

                <div className="flex items-center justify-center sm:justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => void togglePlay()}
                    aria-label={isPlaying ? 'Pause Lunar Drift' : 'Play Lunar Drift'}
                    aria-pressed={isPlaying}
                    className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-full bg-lime text-ink font-extrabold text-base tracking-normal cursor-pointer transition-transform duration-150 ease-out hover:scale-[1.03] active:scale-[0.96]"
                  >
                    {isPlaying ? (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <rect x="6" y="4" width="4.5" height="16" rx="1.2" />
                          <rect x="13.5" y="4" width="4.5" height="16" rx="1.2" />
                        </svg>
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M7 4.75a1 1 0 0 1 1.52-.85l11.25 7.25a1 1 0 0 1 0 1.7L8.52 20.1A1 1 0 0 1 7 19.25V4.75Z" />
                        </svg>
                        <span>Play loop</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => void restart()}
                    aria-label="Restart preview loop"
                    className="w-[48px] h-[48px] rounded-full bg-canvas border border-soft-line text-ink flex items-center justify-center cursor-pointer transition-colors duration-150 hover:bg-ink hover:text-paper hover:border-ink active:scale-[0.95]"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                    aria-pressed={isMuted}
                    className={`w-[48px] h-[48px] rounded-full border flex items-center justify-center cursor-pointer transition-colors duration-150 active:scale-[0.95] ${
                      isMuted
                        ? 'bg-ink text-lime border-ink'
                        : 'bg-canvas border-soft-line text-ink hover:bg-ink hover:text-paper hover:border-ink'
                    }`}
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-7 rounded-2xl bg-canvas/80 border border-soft-line/80 px-4 py-3">
                <canvas
                  ref={canvasRef}
                  data-testid="visualizer"
                  className="block w-full h-[104px]"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5">
                <div className="w-full h-2.5 rounded-full bg-white border border-soft-line/80 overflow-hidden">
                  <div
                    ref={progressBarRef}
                    data-testid="player-progress"
                    className="h-full w-full bg-holo origin-left [transform:scaleX(0)] will-change-transform rounded-full"
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs sm:text-sm text-mute">
                  <span
                    data-testid="player-time"
                    className="tabular-nums font-extrabold text-ink"
                  >
                    {currentTimeLabel} / {durationLabel}
                  </span>
                  <span>Preview loop, generated live in your browser</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
