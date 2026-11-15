// Clean Data Model - No Dummy / Seeder Data (Only Admin User Retained)

export const INITIAL_CATEGORIES = [];

export const INITIAL_MENU_ITEMS = [];

export const INITIAL_ORDERS = [];

export const TOP_CUSTOMER_REVIEWS = [];

export const INITIAL_INGREDIENTS = [];

export const INITIAL_DRIVERS = [];

export const INITIAL_USERS = [
  {
    id: 'u1',
    name: 'System Administrator',
    username: 'admin',
    role: 'Admin',
    phone: '+94 77 019 2831',
    email: 'admin@ceylonfeast.lk',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
  },
];

export const CATERING_SETTINGS_DEFAULT = {
  name: 'Ceylon Feast Smart Catering',
  tagline: 'Sri Lanka’s Premier Cloud Kitchen & Online Catering Service',
  phone: '+94 11 234 5678',
  mobile: '+94 77 890 1234',
  email: 'orders@ceylonfeast.lk',
  address: 'Central Cloud Kitchen, No. 48 Galle Road, Colombo 03, Sri Lanka',
  currency: 'Rs. ',
  taxRate: 0.05,
  whatsappNumber: '+94778901234',
  whatsappPrefix: 'Ayubowan! Here is your verified Ceylon Feast online catering booking confirmation:',
  country: 'Sri Lanka',
  paymentGateway: 'PayHere (LKR)',
};

export const PAST_DAYS_INCOME = [];
