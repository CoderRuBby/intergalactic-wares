import Image from 'next/image';
import Link from 'next/link';

export default function FooterNav() {
  return (
    <footer className='flex flex-col w-full p-3 gap-2 items-center justify-center text-primary-text bg-secondary text-mobile flex-wrap'>
      <nav aria-label='Company links' className='flex gap-4 '>
        <Link href='/about'>About</Link>
        <Link href='/careers'>Careers</Link>
        <Link href='/contact'>Contact</Link>
      </nav>
      <Link href='/'>
        <Image
          src='/logo.svg'
          alt='Intergalactic Wares logo'
          width={2171}
          height={724}
          className='h-17 w-auto'
        />
      </Link>
    </footer>
  );
}
