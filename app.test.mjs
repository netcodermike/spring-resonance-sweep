import assert from 'node:assert/strict';
import test from 'node:test';
import { response, peakFrequency } from './app.mjs';
test('zero frequency gives static displacement and the natural frequency gives a 90 degree lag', () => {
  assert.deepEqual(response(0, 20, .25), { amplitude: 1, phase: 0 });
  assert.deepEqual(response(20, 20, .25), { amplitude: 2, phase: 90 });
  assert.throws(() => response(20, 0, .25), RangeError);
});
test('moderate damping moves the peak below the natural frequency', () => {
  const peak = peakFrequency(45, .14);
  assert.ok(peak > 0 && peak < 45);
  assert.ok(response(peak, 45, .14).amplitude > response(45, 45, .14).amplitude);
  assert.equal(peakFrequency(45, 1), 0);
});

test('static and high-frequency limits do not overflow intermediate terms', () => {
  assert.deepEqual(response(0, 20, Number.MAX_VALUE), { amplitude: 1, phase: 0 });
  assert.deepEqual(response(Number.MAX_VALUE, 1e-15, .25), { amplitude: 0, phase: 180 });
  assert.ok(response(20, 20, Number.MAX_VALUE).amplitude > 0);
  assert.throws(() => peakFrequency(20, 0), RangeError);
});
test('phase grows from less than 90 degrees to more than 90 around natural frequency', () => {
  assert.ok(response(10, 20, .25).phase < 90);
  assert.equal(response(20, 20, .25).phase, 90);
  assert.ok(response(40, 20, .25).phase > 90);
});
