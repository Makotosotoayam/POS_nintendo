export type Category = 'Consoles' | 'Games' | 'Accessories';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
  sku: string;
}

export const products: Product[] = [
  {
    id: 'p-1',
    name: 'Nintendo Switch - OLED Model',
    price: 349.99,
    category: 'Consoles',
    image: '/images/switch-oled.jpg',
    description: '7-inch OLED screen with vibrant colors.',
    sku: 'NS-OLED-WHT'
  },
  {
    id: 'p-2',
    name: 'Nintendo Switch Lite',
    price: 199.99,
    category: 'Consoles',
    image: '/images/switch-lite.jpg',
    description: 'Compact and lightweight, dedicated to handheld play.',
    sku: 'NS-LITE-TRQ'
  },
  {
    id: 'p-3',
    name: 'Nintendo Switch Pro Controller',
    price: 69.99,
    category: 'Accessories',
    image: '/images/pro-controller.jpg',
    description: 'Take your game sessions up a notch with the Pro Controller.',
    sku: 'NS-PRO-CTRL'
  },
  {
    id: 'p-4',
    name: 'Joy-Con (L/R) Controllers',
    price: 79.99,
    category: 'Accessories',
    image: '/images/joy-cons.jpg',
    description: 'Neon Red and Neon Blue Joy-Con controllers.',
    sku: 'NS-JC-RB'
  },
  {
    id: 'p-5',
    name: 'The Legend of Zelda: Tears of the Kingdom',
    price: 69.99,
    category: 'Games',
    image: '/images/zelda.jpg',
    description: 'An epic adventure across the land and skies of Hyrule.',
    sku: 'NS-GAME-ZELDA'
  },
  {
    id: 'p-6',
    name: 'Mario Kart 8 Deluxe',
    price: 59.99,
    category: 'Games',
    image: '/images/mario-kart.jpg',
    description: 'Race and battle your friends in the definitive version of Mario Kart 8.',
    sku: 'NS-GAME-MK8'
  }
];
