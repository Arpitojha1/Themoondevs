import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARP_PATTERN,
  BPM,
  CHORD_INTERVALS,
  CHORD_ROOTS,
  LOOP_DURATION,
  STEP_DURATION,
  TOTAL_STEPS,
  computeAnalyserBarHeight,
  computeIdleBarHeight,
  computeLoopProgress,
  formatTime,
  getStepEvents,
  midiToFreq,
  sampleVisualizerBarHeights,
} from './loopMath';

test('midiToFreq converts standard MIDI notes accurately', () => {
  assert.ok(Math.abs(midiToFreq(69) - 440) < 1e-9);
  assert.ok(Math.abs(midiToFreq(57) - 220) < 1e-9);
  assert.ok(Math.abs(midiToFreq(45) - 110) < 1e-9);
});

test('timing constants match 92 BPM eighth-note 64-step ~21s loop', () => {
  assert.equal(BPM, 92);
  assert.ok(Math.abs(STEP_DURATION - 60 / 92 / 2) < 1e-9);
  assert.equal(TOTAL_STEPS, 64);
  assert.ok(LOOP_DURATION > 20.5 && LOOP_DURATION < 21.2);
  assert.equal(formatTime(0), '0:00');
  assert.equal(formatTime(LOOP_DURATION), '0:21');
  assert.equal(formatTime(65), '1:05');
});

test('getStepEvents schedules pads on bar starts, arpeggio every step, and kick every 4 steps', () => {
  // Step 0: Bar 0 (root 57, [0,3,7,10]), pad + arp + kick
  const step0 = getStepEvents(0);
  assert.equal(step0.barIndex, 0);
  assert.equal(step0.padNotes.length, 3);
  assert.equal(step0.padNotes[0].midi, 45);
  assert.equal(step0.padNotes[0].waveform, 'sine');
  assert.equal(step0.padNotes[0].gain, 0.45);
  assert.equal(step0.padNotes[0].duration, 2.5);
  assert.equal(step0.padNotes[1].midi, 60);
  assert.equal(step0.padNotes[1].waveform, 'triangle');
  assert.equal(step0.padNotes[1].gain, 0.1);
  assert.equal(step0.padNotes[2].midi, 64);
  assert.equal(step0.arpNote.midi, 57 + 12 + CHORD_INTERVALS[0][ARP_PATTERN[0]]);
  assert.equal(step0.arpNote.waveform, 'square');
  assert.equal(step0.arpNote.gain, 0.04);
  assert.equal(step0.arpNote.duration, 0.45);
  assert.deepEqual(step0.kick, {
    startFreq: 130,
    endFreq: 40,
    sweepDuration: 0.15,
    decayDuration: 0.25,
  });

  // Step 1: no pad, no kick, arp uses pattern index 1
  const step1 = getStepEvents(1);
  assert.equal(step1.padNotes.length, 0);
  assert.equal(step1.kick, null);
  assert.equal(step1.arpNote.midi, 57 + 12 + CHORD_INTERVALS[0][ARP_PATTERN[1]]);

  // Step 4: kick triggers, no pad
  const step4 = getStepEvents(4);
  assert.equal(step4.padNotes.length, 0);
  assert.ok(step4.kick !== null);

  // Step 8, 16, 24 cycle through roots 53, 60, 55; step 32 loops back to root 57
  assert.equal(getStepEvents(8).padNotes[0].midi, CHORD_ROOTS[1] - 12);
  assert.equal(getStepEvents(16).padNotes[0].midi, CHORD_ROOTS[2] - 12);
  assert.equal(getStepEvents(24).padNotes[0].midi, CHORD_ROOTS[3] - 12);
  assert.equal(getStepEvents(32).padNotes[0].midi, CHORD_ROOTS[0] - 12);
});

test('progress and visualizer bar height calculations stay bounded', () => {
  assert.equal(computeLoopProgress(0, 21), 0);
  assert.ok(Math.abs(computeLoopProgress(10.5, 21) - 0.5) < 1e-9);
  assert.ok(Math.abs(computeLoopProgress(21, 21) - 0) < 1e-9);

  const idleMoving = computeIdleBarHeight(5, 1.2, 120, false);
  const idleStatic = computeIdleBarHeight(5, 1.2, 120, true);
  assert.ok(idleMoving >= 6 && idleMoving <= 30);
  assert.ok(idleStatic >= 6 && idleStatic <= 30);

  assert.equal(computeAnalyserBarHeight(0, 120), 6);
  assert.ok(computeAnalyserBarHeight(255, 120) > 100);

  // Simulate 64 FFT bins under 2200Hz lowpass (active energy in bins 0..10)
  const fakeBins = new Uint8Array(64);
  for (let b = 0; b <= 10; b++) {
    fakeBins[b] = 180 - b * 12;
  }
  const bars = sampleVisualizerBarHeights(fakeBins, 40, 120);
  assert.equal(bars.length, 40);
  assert.ok(bars[0] > 60);
  assert.ok(bars[20] > 40);
  assert.ok(bars[35] > 20);
});

import { filterStepEventsByStems } from './loopMath';

test('filterStepEventsByStems mutes individual synth layers cleanly', () => {
  const step0 = getStepEvents(0);
  const allOn = filterStepEventsByStems(step0, { pad: true, arp: true, kick: true });
  assert.equal(allOn.padNotes.length, 3);
  assert.ok(allOn.arpNote !== null);
  assert.ok(allOn.kick !== null);

  const onlyArp = filterStepEventsByStems(step0, { pad: false, arp: true, kick: false });
  assert.equal(onlyArp.padNotes.length, 0);
  assert.ok(onlyArp.arpNote !== null);
  assert.equal(onlyArp.kick, null);
});
