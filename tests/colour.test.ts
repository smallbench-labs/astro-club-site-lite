import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contrast, onColour, isHex, INK, PAPER } from '../src/lib/colour.ts';

test('contrast: WCAG reference values', () => {
  assert.equal(contrast('#000000', '#FFFFFF').toFixed(2), '21.00');
  assert.equal(contrast('#FFFFFF', '#FFFFFF').toFixed(2), '1.00');
  assert.ok(contrast(INK, PAPER) > 15);
});
test('demo colours: navy primary is usable as text on the page, gold is not', () => {
  assert.ok(contrast('#1F3A5F', PAPER) >= 4.5);
  assert.ok(contrast('#E3A72F', PAPER) < 4.5);
});
test('onColour picks white on dark kits and ink on light ones', () => {
  assert.equal(onColour('#1F3A5F'), '#FFFFFF');
  assert.equal(onColour('#E3A72F'), INK);
  assert.equal(onColour('#FFFFFF'), INK);
});
test('isHex accepts #rgb and #rrggbb only', () => {
  assert.ok(isHex('#fff') && isHex('#1F3A5F'));
  assert.ok(!isHex('1F3A5F') && !isHex('#12345') && !isHex('navy'));
});
