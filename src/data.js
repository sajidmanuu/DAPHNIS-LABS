/**
 * Dummy arrays used by the app.
 * - users: simple user objects
 * - items: product-like items
 * - rounds: example 'game' rounds (inspired by Plinko assignment) but static
 */

export const users = [
  { id: 'u1', name: 'Sajid Khan', email: 'sajid@example.com', role: 'admin' },
  { id: 'u2', name: 'Neha Sharma', email: 'neha@example.com', role: 'user' },
  { id: 'u3', name: 'Rohit Verma', email: 'rohit@example.com', role: 'user' },
]

export const items = [
  { id: 'i1', title: 'Starter Pack', price: 100, tags: ['beginner','small']},
  { id: 'i2', title: 'Pro Pack', price: 500, tags: ['pro','popular']},
  { id: 'i3', title: 'Enterprise', price: 1200, tags: ['enterprise']},
]

export const rounds = [
  {
    id: 'r1',
    createdAt: '2025-11-01T08:00:00Z',
    rows: 12,
    dropColumn: 6,
    binIndex: 6,
    pegMapHash: 'examplehash1',
    combinedSeed: 'seed1',
    pathJson: [ 'R','L','R','L','L','R','R','L','L','R','R','L' ]
  },
  {
    id: 'r2',
    createdAt: '2025-11-12T10:30:00Z',
    rows: 12,
    dropColumn: 2,
    binIndex: 3,
    pegMapHash: 'examplehash2',
    combinedSeed: 'seed2',
    pathJson: [ 'L','L','R','R','L','L','R','L','R','L','R','L' ]
  }
]
