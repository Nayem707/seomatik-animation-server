import assert from 'node:assert/strict';
import test from 'node:test';
import { buildProductStats } from './products.stats';

test('counts all 109 products independently of the 100-item list page', () => {
  const stats = buildProductStats(
    [
      { status: 'ACTIVE', count: 107 },
      { status: 'DRAFT', count: 1 },
      { status: 'ARCHIVED', count: 1 },
    ],
    8,
  );

  assert.deepEqual(stats, {
    total: 109,
    active: 107,
    draft: 1,
    archived: 1,
    outOfStock: 8,
  });
});

test('refreshes global counts after creation and a status change', () => {
  const afterCreation = buildProductStats(
    [
      { status: 'ACTIVE', count: 108 },
      { status: 'DRAFT', count: 1 },
      { status: 'ARCHIVED', count: 1 },
    ],
    9,
  );
  const afterStatusChange = buildProductStats(
    [
      { status: 'ACTIVE', count: 107 },
      { status: 'DRAFT', count: 2 },
      { status: 'ARCHIVED', count: 1 },
    ],
    9,
  );

  assert.equal(afterCreation.total, 110);
  assert.equal(afterCreation.active, 108);
  assert.equal(afterStatusChange.active, 107);
  assert.equal(afterStatusChange.draft, 2);
});
