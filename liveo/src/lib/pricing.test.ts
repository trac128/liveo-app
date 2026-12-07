import { test } from 'node:test';
import assert from 'node:assert/strict';
import { effectivePrice, discountPercent, cartSubtotal, cartCount } from './pricing.ts';

test('effectivePrice ignores a sale price that is not a discount', () => {
  assert.equal(effectivePrice({ price: 1000 }), 1000);
  assert.equal(effectivePrice({ price: 1000, salePrice: 800 }), 800);
  assert.equal(effectivePrice({ price: 1000, salePrice: 1200 }), 1000);
  assert.equal(effectivePrice({ price: 1000, salePrice: 1000 }), 1000);
});

test('discountPercent rounds and handles no discount', () => {
  assert.equal(discountPercent({ price: 1000, salePrice: 750 }), 25);
  assert.equal(discountPercent({ price: 999, salePrice: 666 }), 33);
  assert.equal(discountPercent({ price: 500 }), 0);
  assert.equal(discountPercent({ price: 0, salePrice: 0 }), 0);
});

test('cart totals use effective prices and sanitise quantities', () => {
  const lines = [
    { product: { price: 1000, salePrice: 800 }, qty: 2 },
    { product: { price: 500 }, qty: 1 },
    { product: { price: 300 }, qty: -3 },
  ];
  assert.equal(cartSubtotal(lines), 2100);
  assert.equal(cartCount(lines), 3);
});
