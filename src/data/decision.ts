export interface Scenario {
  boundary: 'unclear' | 'clear';
  pressure: 'shared' | 'independent';
  operations: 'limited' | 'ready';
}

export const options = {
  modular: {
    title: 'Start with a modular application',
    tradeoff:
      'Shared deployment keeps operations simpler. Guard module boundaries so changes remain local.',
    next: 'Track which releases, scale demands, or failure modes actually need isolation.',
  },
  prepare: {
    title: 'Clarify boundaries before extracting',
    tradeoff:
      'Keeping deployment shared buys time to establish ownership and operational readiness. Independent scaling or releases remain constrained.',
    next: 'Map dependencies and test one candidate boundary. Establish service ownership, telemetry, and recovery practices.',
  },
  extract: {
    title: 'Evaluate extracting one service',
    tradeoff:
      'Independent releases or scaling can address the pressure. A service adds network failures, operational work, and data coordination.',
    next: 'Pilot one well-bounded service and compare release lead time, reliability, and operational cost with the current baseline.',
  },
};

export function evaluate({ boundary, pressure, operations }: Scenario) {
  if (pressure === 'shared') return options.modular;
  if (boundary === 'unclear' || operations === 'limited')
    return options.prepare;
  return options.extract;
}
