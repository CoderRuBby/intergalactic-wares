import { FilterOption } from '../types/filters';
import { categoriesMockData } from './mock-data';

export function getCategories(): FilterOption[] {
  if (process.env.USE_MOCK_DATA === 'true') {
    return categoriesMockData;
  } else {
    return [];
  }
}
