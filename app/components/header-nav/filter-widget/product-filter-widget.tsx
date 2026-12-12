import { getCategories } from '@/app/lib/get-data';
import ProductFilterClient from './product-filter-client';
import { FilterOption } from '@/app/types/filters';

export default async function ProductFilterWidget() {
  const categories: FilterOption[] = await Promise.all(getCategories());

  return <ProductFilterClient categories={categories} />;
}
