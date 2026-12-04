import { describe, expect, it } from 'vitest';
import { calculateTotal } from './calculateTotal';

describe('calculateTotal', () => {
  it('sums prices in minor currency units', () => {
    expect(calculateTotal([1250, 799])).toBe(2049);
  });

  it('returns zero for an empty list', () => {
    expect(calculateTotal([])).toBe(0);
  });
});
