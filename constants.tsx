
import { MenuItem, Order, OrderStatus, Reservation } from './types';

export const INITIAL_MENU: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Mushroom Risotto',
    description: 'Creamy arborio rice with wild mushrooms and fresh black truffle shavings.',
    price: 24.99,
    category: 'Main',
    available: true,
    imageUrl: 'https://picsum.photos/seed/risotto/400/300'
  },
  {
    id: '2',
    name: 'Bruschetta Pomodoro',
    description: 'Toasted sourdough topped with vine-ripened tomatoes, basil, and balsamic glaze.',
    price: 12.50,
    category: 'Starter',
    available: true,
    imageUrl: 'https://picsum.photos/seed/bruschetta/400/300'
  },
  {
    id: '3',
    name: 'Pistachio Lava Cake',
    description: 'Warm chocolate cake with a molten pistachio center, served with vanilla bean gelato.',
    price: 9.99,
    category: 'Dessert',
    available: true,
    imageUrl: 'https://picsum.photos/seed/cake/400/300'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-101',
    customerName: 'John Doe',
    items: [{ menuItemId: '1', quantity: 2, name: 'Truffle Mushroom Risotto' }],
    total: 49.98,
    status: OrderStatus.PREPARING,
    timestamp: new Date().toISOString(),
    tableNumber: 5
  },
  {
    id: 'ORD-102',
    customerName: 'Jane Smith',
    items: [{ menuItemId: '2', quantity: 1, name: 'Bruschetta Pomodoro' }],
    total: 12.50,
    status: OrderStatus.PENDING,
    timestamp: new Date().toISOString(),
    tableNumber: 12
  }
];

export const INITIAL_RESERVATIONS: Reservation[] = [
  {
    id: 'RES-001',
    customerName: 'Robert Brown',
    guests: 4,
    date: '2024-05-20',
    time: '19:00',
    status: 'Confirmed',
    contact: '+1 234 567 8900'
  },
  {
    id: 'RES-002',
    customerName: 'Emily White',
    guests: 2,
    date: '2024-05-20',
    time: '20:30',
    status: 'Pending',
    contact: '+1 987 654 3210'
  }
];
