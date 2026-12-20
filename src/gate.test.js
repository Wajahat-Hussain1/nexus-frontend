import { it, expect } from 'vitest';

it('quality gate demo: intentionally failing test', () => {
  expect(1 + 1).toBe(3);
});
