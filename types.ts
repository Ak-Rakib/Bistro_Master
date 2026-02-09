
export enum OrderStatus {
  PENDING = 'Pending',
  PREPARING = 'Preparing',
  READY = 'Ready',
  DELIVERED = 'Delivered',
  CANCELLED = 'Cancelled'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Starter' | 'Main' | 'Dessert' | 'Drink' | 'Special';
  available: boolean;
  imageUrl: string;
}

export interface Order {
  id: string;
  customerName: string;
  items: { menuItemId: string; quantity: number; name: string }[];
  total: number;
  status: OrderStatus;
  timestamp: string;
  tableNumber?: number;
}

export interface Reservation {
  id: string;
  customerName: string;
  guests: number;
  date: string;
  time: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
  contact: string;
}

export type ViewType = 'dashboard' | 'menu' | 'orders' | 'reservations' | 'ai-insights' | 'feedback';
