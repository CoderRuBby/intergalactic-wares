import { ShoppingCartIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

export default function CartLink() {
  return (
    <Link href='/cart' className=''>
      <ShoppingCartIcon className='size-8 text-icons' />
    </Link>
  );
}
