import type { FilterOption } from '@/app/types/filters';
import { useState } from 'react';

interface FilterModalProps {
  categories: FilterOption[];
  isOpen: boolean;
  onClose: () => void;
}

export default function FilterModal({
  categories,
  isOpen,
  onClose,
}: FilterModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const onClick = (category: string) => {
    if (category === selectedCategory) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(category);
    }
  };
  return (
    <>
      {isOpen && (
        <form aria-label='Filter options'>
          {categories.map((category) => (
            <fieldset key={category.category_id}>
              <legend className='sr-only'>{category.category_name}</legend>
              <button
                aria-label={category.category_name}
                type='button'
                onClick={() => onClick(category.category_name)}
              >
                {category.category_name}
              </button>
              {category.category_name === selectedCategory && (
                <>
                  <label htmlFor={category.category_name}>
                    {'all ' + category.category_name}
                    <input
                      type='radio'
                      id={category.category_name}
                      name='category_name'
                      value={category.category_name}
                    />
                  </label>
                  {category.subcategories.map((subcategory) => (
                    <label key={subcategory.category_name}>
                      {subcategory.category_name}
                      <input
                        type='radio'
                        id={subcategory.category_name}
                        name='category_name'
                        value={subcategory.category_name}
                      />
                    </label>
                  ))}
                </>
              )}
            </fieldset>
          ))}
          <button onClick={onClose}>X</button>
        </form>
      )}
    </>
  );
}
