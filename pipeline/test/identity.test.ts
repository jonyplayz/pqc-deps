import { describe, expect, it } from 'vitest';
import { isUnreachable } from '../src/identity';

describe('isUnreachable', () => {
  it('treats network errors, timeouts, bot blocks and server errors as unreachable', () => {
    for (const d of [
      'fetch failed',
      'The operation was aborted due to timeout',
      'HTTP 401',
      'HTTP 403',
      'HTTP 429',
      'HTTP 503',
    ])
      expect(isUnreachable(d)).toBe(true);
  });

  it('keeps pages that are gone as failures', () => {
    for (const d of ['HTTP 404', 'HTTP 410', 'HTTP 400']) expect(isUnreachable(d)).toBe(false);
  });
});
