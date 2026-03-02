import { ItemConfig } from './types';

import tshirtImg from './assets/фут.png';
import hoodieImg from './assets/худ.png';
import shopperImg from './assets/шоп.png';

export const ITEMS: ItemConfig[] = [
  {
    id: 'tshirt',
    name: 'Футболка',
    imageUrl: tshirtImg,
    imageUrlBack: tshirtImg,
    price: 1500,
    extraPrintPrice: 500,
  },
  {
    id: 'hoodie',
    name: 'Худи',
    imageUrl: hoodieImg,
    imageUrlBack: hoodieImg,
    price: 3500,
    extraPrintPrice: 700,
  },
  {
    id: 'shopper',
    name: 'Шоппер',
    imageUrl: shopperImg,
    price: 800,
  },
  {
    id: 'mug',
    name: 'Кружка',
    imageUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80',
    price: 600,
  },
  {
    id: 'backpack',
    name: 'Рюкзак',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    price: 2500,
  },
];
