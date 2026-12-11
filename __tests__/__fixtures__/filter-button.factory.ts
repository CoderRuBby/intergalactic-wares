import type { FilterOption } from '@/app/types/filters';

export function createFixtureFilter(
  overrides: Partial<FilterOption> = {},
): FilterOption {
  return {
    category_id: 1,
    category_name: 'Replace',
    category_slug: 'replace',
    subcategories: [],
    ...overrides,
  };
}
