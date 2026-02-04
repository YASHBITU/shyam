
import { Product, Collection } from './types';

export const COLORS = {
  gold: '#D4AF37',
  champagne: '#F5E6CA',
  obsidian: '#050505',
  emerald: '#004d40',
};

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'The Maharaja Choker',
    category: 'Necklace',
    price: 12500,
    description: 'Exquisite antique gold-plated choker encrusted with royal emerald-toned stones. Handcrafted by master artisans.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
    rating: 5,
    isNew: true,
    occasion: 'Bridal',
  },
  {
    id: 'p2',
    name: 'Celestial Bloom Jhumkas',
    category: 'Earrings',
    price: 4200,
    description: 'Ethereal jhumkas reflecting the shimmer of a moonlit garden. Perfect for festive evenings.',
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    occasion: 'Festive',
  },
  {
    id: 'p3',
    name: 'Rose Gold Empress Bangle',
    category: 'Bracelets',
    price: 8900,
    description: 'A fusion of modern minimalism and imperial grandeur in rose gold. Finished with high-grade zirconias.',
    image: 'https://images.unsplash.com/photo-1611085583191-a3b130a8b19a?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    occasion: 'Party',
  },
  {
    id: 'p4',
    name: 'Velvet Midnight Rani Haar',
    category: 'Necklace',
    price: 21000,
    description: 'Long necklace set that commands presence and grace. Inspired by the royal courts of Rajasthan.',
    image: 'https://images.unsplash.com/photo-1515562141207-7a18b5ce7142?auto=format&fit=crop&q=80&w=800',
    rating: 5,
    occasion: 'Bridal',
  },
  {
    id: 'p5',
    name: 'Aurelian Temple Nath',
    category: 'Bridal',
    price: 3500,
    description: 'Traditional nose ring with intricate filigree work. A staple for the classic Indian bride.',
    image: 'https://images.unsplash.com/photo-1590548784585-643d2b9f291a?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    occasion: 'Bridal',
  },
  {
    id: 'p6',
    name: 'Noor Mangalsutra',
    category: 'Mangalsutra',
    price: 7200,
    description: 'Modern interpretation of the sacred bond. Minimalist black beads meet a brilliant center stone.',
    image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    occasion: 'Daily',
  }
];

export const COLLECTIONS: Collection[] = [
  {
    id: 'c1',
    title: 'The Bridal Edit',
    description: 'Grandeur for the timeless bride.',
    image: 'https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'c2',
    title: 'Emerald Dynasty',
    description: 'The regal allure of deep greens.',
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'c3',
    title: 'Minimalist Majesty',
    description: 'Subtle power for the modern woman.',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=1200',
  },
];
