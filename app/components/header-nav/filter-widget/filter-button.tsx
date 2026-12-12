import Image from 'next/image';

interface FilterButtonProps {
  onClick: () => void;
}

export default function FilterButton({ onClick }: FilterButtonProps) {
  return (
    <button type='button' aria-label='filter product' onClick={onClick}>
      <Image
        src='/placeholder.svg'
        alt='filter product'
        width={800}
        height={600}
        className='h-mobile-nav-height w-auto border-2 border-primary-border rounded-md'
      />
    </button>
  );
}
