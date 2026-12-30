import Link from 'next/link';
import Image from 'next/image';

export default function LogoLink() {
  return (
    <Link href='/'>
      <Image
        src='/logo-wordmark.svg'
        alt='Intergalactic Wares logo'
        width={1546}
        height={410}
        className='h-10 w-auto'
      />
    </Link>
  );
}
