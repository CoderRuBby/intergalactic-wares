import type { FilterOption } from '@/app/types/filters';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/16/solid';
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

  const displaySelectedCategory = (category: string) =>
    selectedCategory === null || selectedCategory === category;
  const isCategorySelected = (category: string) =>
    selectedCategory === category;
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
                <div
                  key={category.category_id}
                  className='flex flex-col w-full'
                >
                  {displaySelectedCategory(category.category_name) && (
                    <fieldset className='flex flex-col w-full'>
                      <legend className='sr-only'>
                        {category.category_name}
                      </legend>
                      <button
                        aria-label={category.category_name}
                        type='button'
                        onClick={() => onClick(category.category_name)}
                        className={`group flex ${isCategorySelected(category.category_name) ? 'justify-start gap-2' : 'justify-between'} items-center h-mobile-nav-button-heights w-full pl-3 focus:outline-primary-focus hover:bg-hover rounded-md`}
                      >
                        {isCategorySelected(category.category_name) && (
                          <ChevronLeftIcon className='group-focus-visible:text-gray-800 size-7 group-hover:text-gray-800' />
                        )}
                        <span>{category.category_name}</span>
                        {!isCategorySelected(category.category_name) && (
                          <ChevronRightIcon className='group-focus-visible:text-gray-800 size-7 group-hover:text-gray-800' />
                        )}
                      </button>
                      {isCategorySelected(category.category_name) && (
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
                  )}
                </div>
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
