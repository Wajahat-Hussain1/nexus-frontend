import { describe, it, expect } from 'vitest';
import { clamp01, pad3, cardStyle } from './utils.js';

describe('clamp01', () => {
  it('limits values to the 0..1 range', () => {
    expect(clamp01(-5)).toBe(0);
    expect(clamp01(0.4)).toBe(0.4);
    expect(clamp01(9)).toBe(1);
  });
});

describe('pad3', () => {
  it('zero-pads and rounds to three digits', () => {
    expect(pad3(0)).toBe('000');
    expect(pad3(7.4)).toBe('007');
    expect(pad3(100)).toBe('100');
  });
});

describe('cardStyle', () => {
  it('keeps the first card in place at scroll 0', () => {
    const s = cardStyle(0, 4, 0, 800);
    expect(s.transform).toBe('translateY(0%) scale(1)');
    expect(s.opacity).toBe('1');
  });

  it('parks later cards fully below the viewport at scroll 0', () => {
    expect(cardStyle(1, 4, 0, 800).transform).toContain('translateY(100%)');
  });

  it('shrinks and fades a card that has been covered', () => {
    const s = cardStyle(0, 4, 800, 800);
    expect(s.transform).toContain('scale(0.9)');
    expect(Number(s.opacity)).toBeCloseTo(0.4);
  });

  it('never recedes the last card', () => {
    expect(cardStyle(3, 4, 5000, 800).transform).toBe('translateY(0%) scale(1)');
  });
});
