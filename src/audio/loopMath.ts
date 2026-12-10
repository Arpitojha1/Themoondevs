export const BPM = 92;
export const STEP_DURATION = 60 / BPM / 2; // eighth-note step in seconds (~0.3261s)
export const TOTAL_STEPS = 64;
export const STEPS_PER_BAR = 8; // 8 eighth notes per 4/4 bar
export const LOOP_DURATION = TOTAL_STEPS * STEP_DURATION; // ~20.87s
export const SCHEDULER_INTERVAL_MS = 50;
export const SCHEDULE_AHEAD_TIME = 0.25;

export const CHORD_ROOTS = [57, 53, 60, 55] as const;
export const CHORD_INTERVALS: readonly (readonly number[])[] = [
  [0, 3, 7, 10],
  [0, 4, 7, 11],
  [0, 4, 7, 11],
  [0, 4, 7, 9],
] as const;
export const ARP_PATTERN = [0, 1, 2, 3, 2, 1, 3, 2] as const;

export const MASTER_GAIN = 0.8;
export const LOWPASS_FREQ = 2200;
export const ANALYSER_FFT_SIZE = 128;
export const VISUALIZER_BAR_COUNT = 40;

export interface StepPadNote {
  midi: number;
  frequency: number;
  waveform: 'sine' | 'triangle';
  gain: number;
  duration: number;
}

export interface StepArpNote {
  midi: number;
  frequency: number;
  waveform: 'square';
  gain: number;
  duration: number;
}

export interface StepKick {
  startFreq: number;
  endFreq: number;
  sweepDuration: number;
  decayDuration: number;
}

export interface StepEvents {
  step: number;
  barIndex: number;
  stepInBar: number;
  padNotes: StepPadNote[];
  arpNote: StepArpNote;
  kick: StepKick | null;
}

export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function getStepEvents(rawStep: number): StepEvents {
  const step = ((rawStep % TOTAL_STEPS) + TOTAL_STEPS) % TOTAL_STEPS;
  const barIndex = Math.floor(step / STEPS_PER_BAR) % CHORD_ROOTS.length;
  const stepInBar = step % STEPS_PER_BAR;
  const root = CHORD_ROOTS[barIndex];
  const intervals = CHORD_INTERVALS[barIndex];

  const padNotes: StepPadNote[] = [];
  if (stepInBar === 0) {
    const bassMidi = root - 12;
    const tone2Midi = root + intervals[1];
    const tone3Midi = root + intervals[2];

    padNotes.push(
      {
        midi: bassMidi,
        frequency: midiToFreq(bassMidi),
        waveform: 'sine',
        gain: 0.45,
        duration: 2.5,
      },
      {
        midi: tone2Midi,
        frequency: midiToFreq(tone2Midi),
        waveform: 'triangle',
        gain: 0.1,
        duration: 2.5,
      },
      {
        midi: tone3Midi,
        frequency: midiToFreq(tone3Midi),
        waveform: 'triangle',
        gain: 0.1,
        duration: 2.5,
      },
    );
  }

  const arpIntervalIndex = ARP_PATTERN[stepInBar];
  const arpMidi = root + 12 + intervals[arpIntervalIndex];
  const arpNote: StepArpNote = {
    midi: arpMidi,
    frequency: midiToFreq(arpMidi),
    waveform: 'square',
    gain: 0.04,
    duration: 0.45,
  };

  const kick: StepKick | null =
    step % 4 === 0
      ? {
          startFreq: 130,
          endFreq: 40,
          sweepDuration: 0.15,
          decayDuration: 0.25,
        }
      : null;

  return {
    step,
    barIndex,
    stepInBar,
    padNotes,
    arpNote,
    kick,
  };
}

export interface ActiveStems {
  pad: boolean;
  arp: boolean;
  kick: boolean;
}

export interface FilteredStepEvents {
  padNotes: StepPadNote[];
  arpNote: StepArpNote | null;
  kick: StepKick | null;
}

export function filterStepEventsByStems(
  events: StepEvents,
  stems: ActiveStems,
): FilteredStepEvents {
  return {
    padNotes: stems.pad ? events.padNotes : [],
    arpNote: stems.arp ? events.arpNote : null,
    kick: stems.kick ? events.kick : null,
  };
}

export function formatTime(seconds: number): string {
  const clamped = Math.max(0, Math.round(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function computeLoopProgress(elapsedSeconds: number, duration: number = LOOP_DURATION): number {
  if (duration <= 0) return 0;
  const wrapped = ((elapsedSeconds % duration) + duration) % duration;
  return wrapped / duration;
}

export function computeIdleBarHeight(
  barIndex: number,
  timeSeconds: number,
  maxHeight: number,
  reducedMotion: boolean,
): number {
  const minBar = 6;
  if (reducedMotion) {
    const gentleStatic = 0.08 + 0.05 * Math.sin(barIndex * 0.45);
    return Math.max(minBar, gentleStatic * maxHeight);
  }
  const wave = Math.sin(timeSeconds * 2.2 + barIndex * 0.38) * 0.5 + 0.5;
  return Math.max(minBar, (0.06 + wave * 0.11) * maxHeight);
}

export function computeAnalyserBarHeight(
  frequencyValue: number,
  maxHeight: number,
): number {
  const normalized = Math.max(0, Math.min(255, frequencyValue)) / 255;
  const curved = Math.pow(normalized, 0.85);
  return Math.max(6, curved * maxHeight * 0.92);
}

/**
 * Maps Web Audio AnalyserNode frequency bins (fftSize 128 -> 64 bins) across
 * all 40 bars. Because the synth signal passes through a 2200Hz lowpass filter,
 * musical energy lives primarily in the lower ~14 bins; interpolating smoothly
 * across that active passband with gentle upper-band tilt compensation keeps
 * every bar reactive to the live audio.
 */
export function sampleVisualizerBarHeights(
  freqData: ArrayLike<number>,
  barCount: number,
  maxHeight: number,
): number[] {
  const heights: number[] = new Array(barCount);
  const binCount = freqData.length;
  if (binCount === 0) {
    heights.fill(6);
    return heights;
  }

  // Active musical range under the 2200Hz lowpass filter (bins 0..11)
  const maxActiveBin = Math.min(binCount - 1, 11);

  for (let i = 0; i < barCount; i++) {
    const t = barCount > 1 ? i / (barCount - 1) : 0;
    // Slightly curved distribution so low-mid and upper harmonics both get rich space
    const exactBin = Math.pow(t, 1.15) * maxActiveBin;
    const lowIdx = Math.floor(exactBin);
    const highIdx = Math.min(binCount - 1, lowIdx + 1);
    const frac = exactBin - lowIdx;

    const raw = freqData[lowIdx] * (1 - frac) + freqData[highIdx] * frac;
    // Gentle compensation for the 2200Hz lowpass roll-off toward higher bars
    const tiltBoost = 1 + t * 0.9;
    heights[i] = computeAnalyserBarHeight(Math.min(255, raw * tiltBoost), maxHeight);
  }

  return heights;
}

