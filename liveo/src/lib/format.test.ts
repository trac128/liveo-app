import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatINR, formatCount, formatStartsIn, initials } from './format.ts';

test('formatINR uses Indian digit grouping', () => {
  assert.equal(formatINR(0), '₹0');
  assert.equal(formatINR(999), '₹999');
  assert.equal(formatINR(1000), '₹1,000');
  assert.equal(formatINR(123456), '₹1,23,456');
  assert.equal(formatINR(1234567), '₹12,34,567');
  assert.equal(formatINR(-2500), '-₹2,500');
  assert.equal(formatINR(99.6), '₹100');
});

test('formatCount abbreviates', () => {
  assert.equal(formatCount(950), '950');
  assert.equal(formatCount(1200), '1.2K');
  assert.equal(formatCount(15400), '15.4K');
  assert.equal(formatCount(2_300_000), '2.3M');
});

test('formatStartsIn', () => {
  assert.equal(formatStartsIn(0), 'Starting now');
  assert.equal(formatStartsIn(25), 'In 25 min');
  assert.equal(formatStartsIn(60), 'In 1h');
  assert.equal(formatStartsIn(135), 'In 2h 15m');
  assert.equal(formatStartsIn(3000), 'In 2d');
});

test('initials', () => {
  assert.equal(initials('Meera Kapoor'), 'MK');
  assert.equal(initials('  zari  '), 'Z');
});
