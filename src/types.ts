export interface Product {
  id: number;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  category: string;
  badge?: string;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
  count: number;
}

export type Page = 'home' | 'categories' | 'brand' | 'computer' | 'accessories';
