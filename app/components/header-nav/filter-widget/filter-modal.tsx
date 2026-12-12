import type { FilterOption } from '@/app/types/filters';

interface FilterModalProps {
  categories: FilterOption[];
  isOpen: boolean;
}

export default function FilterModal({ categories, isOpen }: FilterModalProps) {
  return (
    <>
      {isOpen && (
        <form>
          {categories.map((category) => (
            <label key={category.category_id} htmlFor={category.category_name}>
              <input
                type='checkbox'
                id={category.category_name}
                name='category_name'
                value={category.category_name}
              />
              {category.category_name}
            </label>
          ))}
        </form>
      )}
    </>
  );
}
