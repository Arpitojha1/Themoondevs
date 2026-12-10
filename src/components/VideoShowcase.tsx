import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { formatTime } from '../audio/loopMath';
import { useSharedAudioLoop } from '../context/AudioLoopContext';
import { computeCoverScale, computeVideoShrinkState } from '../utils/videoScrollMath';

gsap.registerPlugin(ScrollTrigger);

const FILM_SRC = '/assets/lunar-drift-film.mp4';
const FILM_POSTER = '/assets/lunar-drift-poster.jpg';

export function VideoShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const topChromeRef = useRef<HTMLDivElement | null>(null);
  const bottomChromeRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const { isPlaying: audioPlaying, isMuted: audioMuted, togglePlay: toggleAudioPlay, toggleMute } =
    useSharedAudioLoop();

  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const [videoTimeLabel, setVideoTimeLabel] = useState('0:00');
  const [videoDurationLabel, setVideoDurationLabel] = useState('0:13');

  const isSoundActive = audioPlaying && !audioMuted;

  const handleToggleSound = async () => {
    if (!audioPlaying) {
      if (audioMuted) {
        toggleMute();
      }
      await toggleAudioPlay();
      return;
    }
    toggleMute();
  };

  const handleToggleVideoPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => {});
      setIsVideoPaused(false);
    } else {
      video.pause();
      setIsVideoPaused(true);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        setVideoDurationLabel(formatTime(video.duration));
      }
    };

    const handleTimeUpdate = () => {
      setVideoTimeLabel(formatTime(video.currentTime));
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('timeupdate', handleTimeUpdate);

    // Ensure seamless muted autoplay loop starts reliably
    void video.play().catch(() => {});

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const overlay = overlayRef.current;
    const topChrome = topChromeRef.current;
    const bottomChrome = bottomChromeRef.current;

    if (!section || !frame || !overlay || !topChrome || !bottomChrome) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      section.dataset.shrinkProgress = '1.00';
      return;
    }

    let coverScale = 1.45;
    let initialOffsetY = 0;

    const measureTargetFrame = () => {
      // Temporarily reset transforms to measure natural layout-framed box geometry
      gsap.set(frame, { scale: 1, y: 0 });
      const stageRect = section.getBoundingClientRect();
      const boxRect = frame.getBoundingClientRect();

      coverScale = computeCoverScale(
        window.innerWidth,
        window.innerHeight,
        boxRect.width,
        boxRect.height,
      );

      const stageCenterY = stageRect.top + stageRect.height / 2;
      const boxCenterY = boxRect.top + boxRect.height / 2;
      initialOffsetY = stageCenterY - boxCenterY;
    };

    const applyProgress = (progress: number) => {
      const state = computeVideoShrinkState(progress, coverScale, initialOffsetY, 24);
      section.dataset.shrinkProgress = state.shrinkProgress.toFixed(2);

      gsap.set(frame, {
        scale: state.scale,
        y: state.translateY,
        borderRadius: `${state.borderRadius}px`,
        transformOrigin: '50% 50%',
      });

      gsap.set(overlay, {
        opacity: state.heroOverlayOpacity,
        y: state.heroOverlayY,
        pointerEvents: state.heroOverlayOpacity > 0.15 ? 'auto' : 'none',
      });

      gsap.set([topChrome, bottomChrome], {
        opacity: state.framedChromeOpacity,
        y: state.framedChromeY,
      });
    };

    const ctx = gsap.context(() => {
      measureTargetFrame();
      applyProgress(0);

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=140%',
        pin: true,
        scrub: 0.65,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefreshInit: () => {
          measureTargetFrame();
        },
        onRefresh: (self) => {
          applyProgress(self.progress);
        },
        onUpdate: (self) => {
          applyProgress(self.progress);
        },
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="film"
      data-testid="video-showcase"
      data-shrink-progress="0.00"
      aria-label="Lunar Drift official visual film"
      className="relative w-full min-h-[100dvh] bg-canvas text-ink overflow-hidden flex items-center py-8 sm:py-12 scroll-mt-0"
    >
      {/* Layout-aligned container that the full-screen looping video shrinks into */}
      <div className="page-shell relative z-10 w-full flex flex-col justify-center">
        {/* Top framed editorial header — revealed once the video shrinks into the page layout */}
        <div
          ref={topChromeRef}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 pb-4 sm:pb-5 motion-reduce:opacity-100"
        >
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="headline-display text-[clamp(1.65rem,4vw,2.65rem)] text-ink">
              Lunar Drift
            </h2>
            <span className="text-sm sm:text-base font-medium text-mute">
              Official Visual Loop · TheMoonDevs Studio
            </span>
          </div>

          <span className="text-xs sm:text-sm font-medium text-mute tabular-nums">
            Continuous playback · 16:9 Anamorphic
          </span>
        </div>

        {/* Video frame: scales from 100vw x 100dvh full-bleed down to this exact 1200px page-shell frame */}
        <div
          ref={frameRef}
          data-testid="shrinking-video-frame"
          className="relative w-full aspect-video max-h-[68vh] bg-ink overflow-hidden will-change-transform motion-reduce:rounded-[24px]"
        >
          <video
            ref={videoRef}
            src={FILM_SRC}
            poster={FILM_POSTER}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="Looping atmospheric midnight visual film for Lunar Drift"
            className="h-full w-full object-cover"
          />

          {/* Subtle measured vignette scrim so edge contrast stays clean at all frames */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/30"
          />
        </div>

        {/* Bottom framed film control bar — revealed cleanly as the video lands inside the layout */}
        <div
          ref={bottomChromeRef}
          className="pt-4 sm:pt-5 flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-4 motion-reduce:opacity-100"
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleVideoPlayback}
              aria-label={isVideoPaused ? 'Resume looping video' : 'Pause looping video'}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full bg-ink text-paper text-xs sm:text-sm font-bold tracking-tight cursor-pointer transition-colors hover:bg-char"
            >
              {isVideoPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Resume film</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Pause film</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => void handleToggleSound()}
              aria-label={isSoundActive ? 'Mute song audio' : 'Play song audio with video'}
              aria-pressed={isSoundActive}
              className={`inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full border text-xs sm:text-sm font-bold tracking-tight cursor-pointer transition-colors ${
                isSoundActive
                  ? 'bg-lime border-lime text-ink'
                  : 'bg-canvas border-ink/20 text-ink hover:border-ink'
              }`}
            >
              {isSoundActive ? (
                <>
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sound on</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Listen with video</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs sm:text-sm text-mute tabular-nums">
            <span data-testid="video-timecode" className="font-bold text-ink">
              {videoTimeLabel} / {videoDurationLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>Looping visual</span>
          </div>
        </div>
      </div>

      {/* Full-screen overlaid headline & song title — visible when video covers 100% of the screen, fades smoothly as it shrinks */}
      <div
        ref={overlayRef}
        data-testid="video-fullscreen-overlay"
        className="absolute inset-0 z-20 flex flex-col justify-between p-6 sm:p-10 lg:p-14 text-paper will-change-transform motion-reduce:hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/45"
        />

        <div className="relative flex items-center justify-between gap-4 text-xs sm:text-sm font-medium text-paper/85">
          <span>TheMoonDevs Studio</span>
          <span className="tabular-nums">Visual Loop · 92 BPM</span>
        </div>

        <div className="relative max-w-4xl">
          <p className="text-sm sm:text-base font-medium text-lime tracking-tight mb-2.5">
            Lunar Drift · Official Visual Film
          </p>
          <h2 className="headline-display text-[clamp(2.5rem,9vw,6.8rem)] text-paper text-balance">
            After midnight, the signal holds.
          </h2>
        </div>

        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void handleToggleSound()}
              className={`inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full text-sm font-extrabold cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-[0.97] ${
                isSoundActive
                  ? 'bg-lime text-ink'
                  : 'bg-paper text-ink hover:bg-lime'
              }`}
            >
              {isSoundActive ? (
                <>
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>Sound on</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                  <span>Unmute song</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleVideoPlayback}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-paper/30 bg-black/35 backdrop-blur-sm text-paper text-sm font-bold cursor-pointer transition-colors hover:border-paper"
            >
              {isVideoPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>

          <p className="text-xs sm:text-sm font-medium text-paper/75">
            Scroll to frame the film
          </p>
        </div>
      </div>
    </section>
  );
}
