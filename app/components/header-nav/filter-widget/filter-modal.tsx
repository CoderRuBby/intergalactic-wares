import type { FilterOption } from '@/app/types/filters';
import { useEffect, useRef, useState } from 'react';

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
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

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
        <dialog
          ref={dialogRef}
          aria-label='Filter options'
          className='bg-transparent overflow-scroll backdrop:bg-black/50 backdrop:backdrop-blur-[2px] fixed h-dvh w-screen max-h-none max-w-none text-center'
        >
          <div className='gap-5 h-full flex flex-col p-5'>
            <form aria-label='Filter options' className='flex flex-col'>
              {categories.map((category) => (
                <fieldset
                  key={category.category_id}
                  className='flex flex-col w-full'
                >
                  <legend className='sr-only'>{category.category_name}</legend>
                  <button
                    aria-label={category.category_name}
                    type='button'
                    onClick={() => onClick(category.category_name)}
                    className='group flex items-center h-mobile-nav-button-heights w-full justify-between pr-45 pl-3 focus:outline-primary-focus hover:bg-hover rounded-md'
                  >
                    <span>{category.category_name}</span>
                    <span
                      aria-hidden={true}
                      className='group-focus-visible:bg-gray-600'
                    >
                      {selectedCategory === category.category_name ? '-' : '+'}
                    </span>
                  </button>
                  {category.category_name === selectedCategory && (
                    <>
                      <div className='flex h-mobile-nav-height items-center gap-2 pl-10 rounded-sm focus-within:ring-2 focus-within:ring-primary-focus hover:bg-hover'>
                        <input
                          type='radio'
                          id={category.category_name}
                          name='category_name'
                          value={category.category_name}
                          className='focus:outline-primary-focus'
                        />
                        <label htmlFor={category.category_name}>
                          {'all ' + category.category_name}
                        </label>
                      </div>
                      {category.subcategories.map((subcategory) => (
                        <div
                          key={subcategory.category_name}
                          className='h-mobile-nav-height flex items-center gap-2 pl-10 rounded-sm focus-within:ring-2 focus-within:ring-primary-focus hover:bg-hover'
                        >
                          <input
                            type='radio'
                            id={subcategory.category_name}
                            name='category_name'
                            value={subcategory.category_name}
                            className='focus:outline-primary-focus'
                          />
                          <label htmlFor={subcategory.category_name}>
                            {subcategory.category_name}
                          </label>
                        </div>
                      ))}
                    </>
                  )}
                </fieldset>
              ))}
            </form>
            <button
              onClick={onClose}
              type='button'
              className='pl-3 pr-3 fixed bottom-30 right-20 rounded-md focus:outline-primary-focus border-2 border-primary-border '
            >
              X
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}
