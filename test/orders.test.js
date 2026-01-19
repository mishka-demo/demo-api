import assert from 'node:assert/strict';
import { test } from 'node:test';
import { orderTotal } from '../src/orders.js';

test('an order is worth the sum of its lines', () => {
  assert.equal(orderTotal([{ price: 2, quantity: 3 }, { price: 1, quantity: 1 }]), 7);
});

test('totals are rounded to cents', () => {
  assert.equal(orderTotal([{ price: 0.1, quantity: 3 }]), 0.3);
});
