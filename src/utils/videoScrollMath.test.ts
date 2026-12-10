import assert from 'node:assert/strict';
import test from 'node:test';
import { computeCoverScale, computeVideoShrinkState } from './videoScrollMath';

test('computeCoverScale guarantees full viewport coverage on desktop and mobile', () => {
  const desktopScale = computeCoverScale(1440, 900, 1120, 630);
  assert.ok(desktopScale >= 900 / 630, 'desktop scale must cover full viewport height');
  assert.ok(desktopScale >= 1440 / 1120, 'desktop scale must cover full viewport width');

  const mobileScale = computeCoverScale(360, 800, 328, 185);
  assert.ok(mobileScale >= 800 / 185, 'mobile scale must cover tall mobile viewport height');
});

test('computeVideoShrinkState transitions cleanly from full-screen overlay to framed layout', () => {
  const coverScale = 1.46;
  const start = computeVideoShrinkState(0, coverScale, -18, 24);
  assert.equal(start.shrinkProgress, 0);
  assert.equal(start.scale, coverScale);
  assert.equal(start.translateY, -18);
  assert.equal(start.borderRadius, 0);
  assert.equal(start.heroOverlayOpacity, 1);
  assert.equal(start.framedChromeOpacity, 0);

  const mid = computeVideoShrinkState(0.46, coverScale, -18, 24);
  assert.ok(mid.shrinkProgress > 0.3 && mid.shrinkProgress < 0.7);
  assert.ok(mid.scale < coverScale && mid.scale > 1);
  assert.equal(mid.heroOverlayOpacity, 0);

  const end = computeVideoShrinkState(1, coverScale, -18, 24);
  assert.equal(end.shrinkProgress, 1);
  assert.equal(end.scale, 1);
  assert.equal(end.translateY, 0);
  assert.equal(end.borderRadius, 24);
  assert.equal(end.heroOverlayOpacity, 0);
  assert.equal(end.framedChromeOpacity, 1);
  assert.equal(end.framedChromeY, 0);
});
