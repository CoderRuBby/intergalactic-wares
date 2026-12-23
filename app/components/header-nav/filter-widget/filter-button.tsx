import { AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';

interface FilterButtonProps {
  onClick: () => void;
}

export default function FilterButton({ onClick }: FilterButtonProps) {
  return (
    <button type='button' aria-label='filter product' onClick={onClick}>
      <AdjustmentsHorizontalIcon className='size-8 text-icons' />
    </button>
  );
}
