import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ANALYSER_FFT_SIZE,
  LOOP_DURATION,
  LOWPASS_FREQ,
  MASTER_GAIN,
  SCHEDULE_AHEAD_TIME,
  SCHEDULER_INTERVAL_MS,
  STEP_DURATION,
  TOTAL_STEPS,
  type ActiveStems,
  computeLoopProgress,
  filterStepEventsByStems,
  formatTime,
  getStepEvents,
} from '../audio/loopMath';

export interface UseAudioLoopOptions {
  /**
   * Optional URL to a real audio file (MP3/WAV/OGG).
   * Leave undefined to use the live Web Audio API preview loop.
   */
  audioSrc?: string;
}

export interface UseAudioLoopResult {
  isPlaying: boolean;
  isMuted: boolean;
  stems: ActiveStems;
  currentTimeLabel: string;
  durationLabel: string;
  togglePlay: () => Promise<void>;
  toggleMute: () => void;
  toggleStem: (stem: keyof ActiveStems) => void;
  restart: () => Promise<void>;
  getAnalyser: () => AnalyserNode | null;
  getProgress: () => number;
}

export function useAudioLoop(options: UseAudioLoopOptions = {}): UseAudioLoopResult {
  const { audioSrc } = options;

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [stems, setStems] = useState<ActiveStems>({ pad: true, arp: true, kick: true });
  const [currentTimeLabel, setCurrentTimeLabel] = useState('0:00');
  const [durationLabel, setDurationLabel] = useState(() => formatTime(LOOP_DURATION));

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const mediaElementRef = useRef<HTMLAudioElement | null>(null);

  const schedulerTimerRef = useRef<number | null>(null);
  const clockTimerRef = useRef<number | null>(null);

  const currentStepRef = useRef(0);
  const nextNoteTimeRef = useRef(0);
  const startTimeRef = useRef(0);
  const isPlayingRef = useRef(false);
  const isMutedRef = useRef(false);
  const stemsRef = useRef<ActiveStems>({ pad: true, arp: true, kick: true });

  const scheduleStep = useCallback((ctx: AudioContext, masterGain: GainNode, step: number, time: number) => {
    const rawEvents = getStepEvents(step);
    const events = filterStepEventsByStems(rawEvents, stemsRef.current);

    for (const note of events.padNotes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = note.waveform;
      osc.frequency.setValueAtTime(note.frequency, time);

      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(note.gain, time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + note.duration);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(time);
      osc.stop(time + note.duration + 0.03);
    }

    if (events.arpNote) {
      const { arpNote } = events;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = arpNote.waveform;
      osc.frequency.setValueAtTime(arpNote.frequency, time);

      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(arpNote.gain, time + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + arpNote.duration);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(time);
      osc.stop(time + arpNote.duration + 0.02);
    }

    if (events.kick) {
      const { startFreq, endFreq, sweepDuration, decayDuration } = events.kick;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(startFreq, time);
      osc.frequency.exponentialRampToValueAtTime(endFreq, time + sweepDuration);

      gain.gain.setValueAtTime(0.75, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + decayDuration);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(time);
      osc.stop(time + decayDuration + 0.02);
    }
  }, []);

  const stopScheduler = useCallback(() => {
    if (schedulerTimerRef.current !== null) {
      window.clearInterval(schedulerTimerRef.current);
      schedulerTimerRef.current = null;
    }
  }, []);

  const startScheduler = useCallback(() => {
    stopScheduler();
    schedulerTimerRef.current = window.setInterval(() => {
      const ctx = ctxRef.current;
      const masterGain = masterGainRef.current;
      if (!ctx || !masterGain || ctx.state !== 'running') return;

      while (nextNoteTimeRef.current < ctx.currentTime + SCHEDULE_AHEAD_TIME) {
        scheduleStep(ctx, masterGain, currentStepRef.current, nextNoteTimeRef.current);
        nextNoteTimeRef.current += STEP_DURATION;
        currentStepRef.current = (currentStepRef.current + 1) % TOTAL_STEPS;
      }
    }, SCHEDULER_INTERVAL_MS);
  }, [scheduleStep, stopScheduler]);

  const initAudioGraph = useCallback(() => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(isMutedRef.current ? 0 : MASTER_GAIN, ctx.currentTime);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(LOWPASS_FREQ, ctx.currentTime);

    const analyser = ctx.createAnalyser();
    analyser.fftSize = ANALYSER_FFT_SIZE;
    analyser.smoothingTimeConstant = 0.8;

    masterGain.connect(lowpass);
    lowpass.connect(analyser);
    analyser.connect(ctx.destination);

    ctxRef.current = ctx;
    masterGainRef.current = masterGain;
    analyserRef.current = analyser;

    if (audioSrc) {
      const audioEl = new Audio(audioSrc);
      audioEl.loop = true;
      audioEl.crossOrigin = 'anonymous';
      audioEl.addEventListener('loadedmetadata', () => {
        if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
          setDurationLabel(formatTime(audioEl.duration));
        }
      });
      const source = ctx.createMediaElementSource(audioEl);
      source.connect(masterGain);
      mediaElementRef.current = audioEl;
    } else {
      const startAt = ctx.currentTime + 0.05;
      startTimeRef.current = startAt;
      nextNoteTimeRef.current = startAt;
      currentStepRef.current = 0;
    }

    return ctx;
  }, [audioSrc]);

  const getElapsedSeconds = useCallback((): number => {
    if (audioSrc && mediaElementRef.current) {
      return mediaElementRef.current.currentTime;
    }
    const ctx = ctxRef.current;
    if (!ctx) return 0;
    const elapsed = Math.max(0, ctx.currentTime - startTimeRef.current);
    return elapsed % LOOP_DURATION;
  }, [audioSrc]);

  const getProgress = useCallback((): number => {
    if (audioSrc && mediaElementRef.current) {
      const dur = mediaElementRef.current.duration;
      if (!Number.isFinite(dur) || dur <= 0) return 0;
      return computeLoopProgress(mediaElementRef.current.currentTime, dur);
    }
    const ctx = ctxRef.current;
    if (!ctx) return 0;
    const elapsed = Math.max(0, ctx.currentTime - startTimeRef.current);
    return computeLoopProgress(elapsed, LOOP_DURATION);
  }, [audioSrc]);

  const syncTimeLabel = useCallback(() => {
    const nextLabel = formatTime(getElapsedSeconds());
    setCurrentTimeLabel((prev) => (prev === nextLabel ? prev : nextLabel));
  }, [getElapsedSeconds]);

  const startClock = useCallback(() => {
    if (clockTimerRef.current !== null) {
      window.clearInterval(clockTimerRef.current);
    }
    syncTimeLabel();
    clockTimerRef.current = window.setInterval(syncTimeLabel, 150);
  }, [syncTimeLabel]);

  const stopClock = useCallback(() => {
    if (clockTimerRef.current !== null) {
      window.clearInterval(clockTimerRef.current);
      clockTimerRef.current = null;
    }
  }, []);

  const togglePlay = useCallback(async () => {
    if (!ctxRef.current) {
      const ctx = initAudioGraph();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (audioSrc && mediaElementRef.current) {
        await mediaElementRef.current.play();
      } else {
        startScheduler();
      }
      isPlayingRef.current = true;
      setIsPlaying(true);
      startClock();
      return;
    }

    const ctx = ctxRef.current;
    if (isPlayingRef.current) {
      stopScheduler();
      stopClock();
      if (audioSrc && mediaElementRef.current) {
        mediaElementRef.current.pause();
      }
      await ctx.suspend();
      syncTimeLabel();
      isPlayingRef.current = false;
      setIsPlaying(false);
    } else {
      await ctx.resume();
      if (audioSrc && mediaElementRef.current) {
        await mediaElementRef.current.play();
      } else {
        if (nextNoteTimeRef.current < ctx.currentTime) {
          nextNoteTimeRef.current = ctx.currentTime + 0.02;
        }
        startScheduler();
      }
      isPlayingRef.current = true;
      setIsPlaying(true);
      startClock();
    }
  }, [audioSrc, initAudioGraph, startClock, startScheduler, stopClock, stopScheduler, syncTimeLabel]);

  const toggleMute = useCallback(() => {
    const next = !isMutedRef.current;
    isMutedRef.current = next;
    setIsMuted(next);
    if (ctxRef.current && masterGainRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        next ? 0 : MASTER_GAIN,
        ctxRef.current.currentTime,
        0.02,
      );
    }
  }, []);

  const toggleStem = useCallback((stem: keyof ActiveStems) => {
    setStems((prev) => {
      const next = { ...prev, [stem]: !prev[stem] };
      stemsRef.current = next;
      return next;
    });
  }, []);

  const restart = useCallback(async () => {
    if (audioSrc && mediaElementRef.current) {
      mediaElementRef.current.currentTime = 0;
      syncTimeLabel();
      return;
    }
    const ctx = ctxRef.current;
    if (!ctx) {
      await togglePlay();
      return;
    }
    const startAt = ctx.currentTime + 0.04;
    startTimeRef.current = startAt;
    nextNoteTimeRef.current = startAt;
    currentStepRef.current = 0;
    setCurrentTimeLabel('0:00');
    if (!isPlayingRef.current) {
      await ctx.resume();
      startScheduler();
      isPlayingRef.current = true;
      setIsPlaying(true);
      startClock();
    }
  }, [audioSrc, startClock, startScheduler, syncTimeLabel, togglePlay]);

  useEffect(() => {
    return () => {
      stopScheduler();
      stopClock();
      if (mediaElementRef.current) {
        mediaElementRef.current.pause();
        mediaElementRef.current.src = '';
        mediaElementRef.current = null;
      }
      if (ctxRef.current) {
        void ctxRef.current.close();
        ctxRef.current = null;
      }
    };
  }, [stopClock, stopScheduler]);

  const getAnalyser = useCallback(() => analyserRef.current, []);

  return {
    isPlaying,
    isMuted,
    stems,
    currentTimeLabel,
    durationLabel,
    togglePlay,
    toggleMute,
    toggleStem,
    restart,
    getAnalyser,
    getProgress,
  };
}
