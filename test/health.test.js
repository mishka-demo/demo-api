import assert from 'node:assert/strict';
import { test } from 'node:test';
import { health } from '../src/health.js';

test('the service reports it is healthy', () => {
  assert.deepEqual(health(), { status: 'ok' });
});
