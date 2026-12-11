import { FilterOption } from '../types/filters';

export const usersMockData = [
  {
    user_id: 1,
    public_id: '32000000-9000-4000-8000-000000000001',
    first_name: 'arthur',
    last_name: 'frederickson',
    primary_language: 'en',
    avatar_url: null,
    user_bio: 'i love pizza',
  },
];

export const loginCredentialsMockData = [
  {
    credential_id: 1,
    user_id: 1,
    email: 'arthur369@glubglub.org',
    password_hash: 'dirtyDog',
  },
];

export const deliveryAddressesMockData = [
  {
    address_id: 1,
    user_id: 1,
    address_name: 'home',
    galaxy: 'milky way',
    street_address: '352 ing holt',
    address_city: 'raana lu',
    state_province: 'wk',
    postal_code: '2440835',
    is_default: true,
  },
];

export const paymentMethodsMockData = [
  {
    payment_id: 1,
    user_id: 1,
    payment_provider: 'crenit',
    payment_token: 'pm_mock_1235973090abfeef',
    card_brand: 'duity bank',
    last_four: '7395',
    exp_month: 19,
    exp_year: 398,
    is_default: true,
  },
];

export const categoriesMockData: FilterOption[] = [
  {
    category_id: 1,
    category_name: 'electronics',
    category_slug: 'electronics',
    subcategories: [
      {
        category_id: 3,
        category_name: 'computers',
        category_slug: 'computers',
      },
    ],
  },
  {
    category_id: 2,
    category_name: 'apparel',
    category_slug: 'apparel',
    subcategories: [],
  },
  {
    category_id: 4,
    category_name: 'appliances',
    category_slug: 'appliances',
    subcategories: [],
  },
];

export const productsMockData = [
  {
    product_id: 1,
    category_id: 'appliances',
    product_name: 'living washing machine',
    product_description: 'a washing machine that is alive!',
    created_at: '2026-12-05T13:09:00-08:00',
  },
];

export const skusMockData = [
  {
    sku_id: 1,
    product_id: 1,
    sku_code: 'APL-WM-SE-FRONT-WHT',
    sku_price: 357000.0,
    stock_qty: 78,
    sku_attributes: {
      finish: 'White',
      load_type: 'Front Load',
      capacity_cu_ft: 4.5,
      voltage: '120V',
      smart_wifi: true,
    },
  },
];

export const reviewsMockData = [
  {
    review_id: 1,
    product_id: 1,
    user_id: 1,
    rating: 5,
    comment:
      'Hands down best washing machine ive ever owned!!! Really livens up the place',
    created_at: '2026-12-05T13:09:00-08:00',
  },
];

export const cartsMockData = [
  {
    cart_id: 1,
    cart_hash: '32095000-5300-7200-8000-000007800001',
    user_id: 1,
    created_at: '2026-12-05T13:09:00-08:00',
    updated_at: '2026-12-05T13:09:00-08:00',
  },
];

export const cartItemsMockData = [
  {
    item_id: 1,
    cart_id: 1,
    sku_id: 1,
    item_quantity: 1,
  },
];

export const ordersMockData = [
  {
    order_id: 1,
    order_number: '32093300-5300-7200-8770-029007800001',
    user_id: 1,
    subtotal_amount: 357000.0,
    discount_amount: 0.0,
    shipping_amount: 55000.0,
    tax_amount: 2400.0,
    total_amount: 414400.0,
    created_at: '2026-12-05T13:09:00-08:00',
  },
];

export const orderItemsMockData = [
  {
    order_item_id: 1,
    order_id: 1,
    skus_id: 1,
    item_quantity: 1,
    price_at_purchase: 357000.0,
  },
];
