
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  rating: number;
  isNew?: boolean;
  occasion?: 'Bridal' | 'Festive' | 'Daily' | 'Party';
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  image: string;
}

export type AppView = 'home' | 'collections' | 'bridal' | 'bespoke' | 'heritage' | 'story';
