import { describe, expect, it } from 'vitest';
import { evaluate, options } from '../../src/data/decision';

describe('decision lab', () => {
  for (const boundary of ['unclear', 'clear'] as const) {
    for (const operations of ['limited', 'ready'] as const) {
      it(`defaults to modular with shared pressure: ${boundary}, ${operations}`, () => {
        expect(evaluate({ boundary, operations, pressure: 'shared' })).toBe(
          options.modular,
        );
      });
      it(`handles independent pressure: ${boundary}, ${operations}`, () => {
        expect(
          evaluate({ boundary, operations, pressure: 'independent' }),
        ).toBe(
          boundary === 'clear' && operations === 'ready'
            ? options.extract
            : options.prepare,
        );
      });
    }
  }
});
