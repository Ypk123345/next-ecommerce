
import { Product, Order, User } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'Experience studio-quality sound with active noise cancellation and 40-hour battery life.',
    price: 299.99,
    category: 'Electronics',
    imageUrl: PlaceHolderImages.find(img => img.id === 'product-1')?.imageUrl || '',
    stock: 25,
    features: ['Noise Cancellation', '40h Battery', 'Bluetooth 5.2', 'Deep Bass']
  },
  {
    id: '2',
    name: 'Minimalist Watch',
    description: 'A timeless piece of precision engineering with a sleek stainless steel finish.',
    price: 189.00,
    category: 'Accessories',
    imageUrl: PlaceHolderImages.find(img => img.id === 'product-2')?.imageUrl || '',
    stock: 12,
    features: ['Sapphire Glass', 'Water Resistant', 'Automatic Movement']
  },
  {
    id: '3',
    name: 'Leather Everyday Backpack',
    description: 'Handcrafted genuine leather backpack designed for modern commuters and travelers.',
    price: 145.50,
    category: 'Fashion',
    imageUrl: PlaceHolderImages.find(img => img.id === 'product-3')?.imageUrl || '',
    stock: 8,
    features: ['Genuine Leather', 'Laptop Sleeve', 'Ergonomic Straps']
  },
  {
    id: '4',
    name: 'Smart Ambient Desk Lamp',
    description: 'Adaptive lighting that changes based on your task and environment. App-controlled.',
    price: 79.99,
    category: 'Technology',
    imageUrl: PlaceHolderImages.find(img => img.id === 'product-4')?.imageUrl || '',
    stock: 50,
    features: ['Dimming', 'App Control', 'USB-C Charging']
  },
  {
    id: '5',
    name: 'Ergonomic Executive Chair',
    description: 'Work in comfort with lumbar support and adjustable breathable mesh backing.',
    price: 349.00,
    category: 'Furniture',
    imageUrl: PlaceHolderImages.find(img => img.id === 'product-5')?.imageUrl || '',
    stock: 15,
    features: ['Lumbar Support', '3D Armrests', 'Breathable Mesh']
  },
  {
    id: '6',
    name: 'Mechanical Gaming Keyboard',
    description: 'Tactile switches with customizable RGB lighting and programmable macro keys.',
    price: 129.99,
    category: 'Electronics',
    imageUrl: PlaceHolderImages.find(img => img.id === 'product-6')?.imageUrl || '',
    stock: 30,
    features: ['Cherry MX Blue', 'Per-key RGB', 'Metal Frame']
  }
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'John Doe', email: 'john@example.com', role: 'user' },
  { id: 'u2', name: 'Admin Jane', email: 'admin@shopease.com', role: 'admin' }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    userId: 'u1',
    items: [{ ...MOCK_PRODUCTS[0], quantity: 1 }],
    total: 299.99,
    status: 'delivered',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    shippingAddress: {
      name: 'John Doe',
      email: 'john@example.com',
      address: '123 Main St',
      city: 'New York',
      zipCode: '10001'
    }
  }
];
