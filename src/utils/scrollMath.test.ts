import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp01, computeStageTransforms, smoothRange } from './scrollMath';

test('clamp01 and smoothRange stay bounded in [0, 1]', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0.4), 0.4);
  assert.equal(clamp01(2.5), 1);
  assert.equal(smoothRange(0.1, 0.2, 0.8), 0);
  assert.ok(Math.abs(smoothRange(0.5, 0.2, 0.8) - 0.5) < 1e-12);
  assert.equal(smoothRange(0.9, 0.2, 0.8), 1);
});

test('computeStageTransforms begins as white hero, expands dark stage, then reveals cover from left', () => {
  const start = computeStageTransforms(0);
  assert.equal(start.expandProgress, 0);
  assert.equal(start.heroTextOpacity, 1);
  assert.equal(start.coverRevealProgress, 0);
  assert.equal(start.coverTranslateXPercent, -115);
  assert.equal(start.storyOpacity, 0);

  const midExpand = computeStageTransforms(0.46);
  assert.equal(midExpand.expandProgress, 1);
  assert.equal(midExpand.heroTextOpacity, 0);
  assert.ok(midExpand.coverRevealProgress > 0 && midExpand.coverRevealProgress < 1);

  const settled = computeStageTransforms(1);
  assert.equal(settled.expandProgress, 1);
  assert.equal(settled.coverRevealProgress, 1);
  assert.equal(settled.coverTranslateXPercent, 0);
  assert.equal(settled.coverRotateDeg, 0);
  assert.equal(settled.storyOpacity, 1);
  assert.equal(settled.storyY, 0);
});
