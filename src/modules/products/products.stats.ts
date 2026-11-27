export type ProductStatusCount = {
  status: 'ACTIVE' | 'DRAFT' | 'ARCHIVED';
  count: number;
};

export function buildProductStats(statusCounts: ProductStatusCount[], outOfStock: number) {
  const counts = { ACTIVE: 0, DRAFT: 0, ARCHIVED: 0 };

  for (const { status, count } of statusCounts) {
    counts[status] = count;
  }

  return {
    total: counts.ACTIVE + counts.DRAFT + counts.ARCHIVED,
    active: counts.ACTIVE,
    draft: counts.DRAFT,
    archived: counts.ARCHIVED,
    outOfStock,
  };
}
