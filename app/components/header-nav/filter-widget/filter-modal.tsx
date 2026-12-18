import type { FilterOption } from '@/app/types/filters';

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
  return (
    <>
      {isOpen && (
        <form aria-label='Filter options'>
          {categories.map((category) => (
            <fieldset key={category.category_id}>
              <legend>{category.category_name}</legend>
              <label htmlFor={category.category_name}>
                {'all ' + category.category_name}
                <input
                  type='radio'
                  id={category.category_name}
                  name='category_name'
                  value={category.category_name}
                />
              </label>
              {category.subcategories.length > 0 && (
                <>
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
