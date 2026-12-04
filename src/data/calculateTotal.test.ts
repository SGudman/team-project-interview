import { describe, expect, it } from 'vitest';
import { calculateTotal } from './calculateTotal';

describe('calculateTotal', () => {
  it('sums prices in minor currency units', () => {
    expect(calculateTotal([1250, 799])).toBe(2049);
  });

  it('returns zero for an empty list', () => {
    expect(calculateTotal([])).toBe(0);
  });

  it('returns the price of one book', () => {
    expect(calculateTotal([1200])).toBe(1200);
  });

  it('counts both prices properly when they are equal', () => {
    expect(calculateTotal([799, 799])).toBe(1598);
  });
});
