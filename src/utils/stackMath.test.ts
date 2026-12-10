import test from 'node:test';
import assert from 'node:assert/strict';
import { computeStackCardSpec } from './stackMath';

test('computeStackCardSpec computes falling drop-in entry and progressive depth scaling for 3 cards', () => {
  const card0 = computeStackCardSpec(0, 3);
  const card1 = computeStackCardSpec(1, 3);
  const card2 = computeStackCardSpec(2, 3);

  assert.equal(card0.restingY, 0);
  assert.equal(card0.entryFromY, 0);
  assert.equal(card0.entryFromScale, 1);
  assert.ok(card0.coveredScale < card1.coveredScale);

  assert.equal(card1.restingY, 22);
  assert.equal(card1.entryFromY, -56);
  assert.equal(card1.entryFromScale, 1.05);
  assert.ok(card1.coveredScale < card2.coveredScale);

  assert.equal(card2.restingY, 44);
  assert.equal(card2.coveredScale, 1);
  assert.equal(card2.entryFromY, -56);
});
