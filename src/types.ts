export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'vegetables' | 'fruits' | 'beceries' | 'beverages' | 'snacks' | 'spices';
  image: string;
  rating: number;
  reviewsCount: number;
  weight: string;
  isNew?: boolean;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type TabType = 'home' | 'offers' | 'about' | 'contact' | 'wishlist' | 'blogs';

export interface BlogItem {
  id: string;
  title: string;
  summary: string;
  image: string;
  date: string;
  category: string;
}
