import SearchBar from './search-bar';
import LoginLink from './account-widget/login-link';
import CartLink from './cart-widget/cart-link';
import LogoLink from './logo-link';
import ProductFilterWidget from './filter-widget/product-filter-widget';

export default function HeaderNav() {
  return (
    <header className='p-3 flex flex-col gap-3'>
      <div className='w-full flex items-center gap-3 justify-between '>
        <LogoLink />
        <div className='flex flex-row gap-2 items-center'>
          <LoginLink />
          <CartLink />
        </div>
      </div>
      <div className='flex justify-evenly gap-3'>
        <ProductFilterWidget />
        <SearchBar />
      </div>
    </header>
  );
}
