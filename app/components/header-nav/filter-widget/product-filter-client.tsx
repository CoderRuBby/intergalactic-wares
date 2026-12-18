'use client';

import { FilterOption } from '@/app/types/filters';
import FilterButton from './filter-button';
import FilterModal from './filter-modal';
import { useState } from 'react';

export interface ProductFilterClientProps {
  categories: FilterOption[];
}

export default function ProductFilterClient({
  categories,
}: ProductFilterClientProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div>
      <FilterButton onClick={() => setIsOpen(true)} />
      <FilterModal
        categories={categories}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}
