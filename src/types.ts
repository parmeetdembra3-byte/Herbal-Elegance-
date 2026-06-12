/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  shortDescription: string;
  description: string;
  benefits: string[];
  ingredients: string[];
  usageInstructions: string;
  // Multiple photos support as requested
  images: string[]; // local Base64 strings or default SVGs
  category: string;
  stock: number;
  rating: number;
  reviews: Review[];
  isBestSeller?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  paymentMethod: string;
  paymentDetails?: {
    accountNumber?: string;
    transactionId?: string;
  };
  items: OrderItem[];
  totalAmount: number;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  orderCount: number;
  joinDate: string;
}

export interface Banners {
  hero: string; // Base64 or default SVG
  marketing: string; // Special promo banner
  gallery: string[]; // Uploaded gallery images
}

export interface SEOConfig {
  title: string;
  metaDescription: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
}
