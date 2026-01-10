
import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'MacBook Pro 16',
    price: 2499.99,
    category: 'Creative',
    description: 'Designed for visionaries. The Zenith Pro features a stunning 16-inch OLED display and the latest performance architecture.',
    image: 'https://images.unsplash.com/photo-1517336712462-83604a559882?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1517336712462-83604a559882?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop'
    ],
    specs: {
      cpu: '16-Core Ultra 9',
      gpu: 'RTX 4080 Mobile',
      ram: '64GB DDR5',
      storage: '2TB NVMe Gen5'
    }
  },
  {
    id: '2',
    name: 'Kemar AirLight X',
    price: 1299,
    category: 'Ultraportable',
    description: 'Lighter than air, stronger than ever. The perfect companion for those who move at the speed of thought.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516387933901-8266440c95e8?q=80&w=800&auto=format&fit=crop'
    ],
    specs: {
      cpu: '8-Core M3 Equivalent',
      gpu: 'Integrated Graphics',
      ram: '16GB Unified',
      storage: '512GB SSD'
    }
  },
  {
    id: '3',
    name: 'Kemar Executive S7',
    price: 1899,
    category: 'Business',
    description: 'Sophistication meets power. A clean, professional aesthetic for the modern workplace.',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=800&auto=format&fit=crop'
    ],
    specs: {
      cpu: 'Intel i7-13th Gen',
      gpu: 'Iris Xe',
      ram: '32GB RAM',
      storage: '1TB SSD'
    }
  },
  {
    id: '4',
    name: 'Kemar Nebula G9',
    price: 2999,
    category: 'Gaming',
    description: 'Immersive gameplay in a sleek package. No bulky frames, just pure performance and subtle RGB accents.',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800&auto=format&fit=crop'
    ],
    specs: {
      cpu: 'Ryzen 9 7945HX',
      gpu: 'RTX 4090 Mobile',
      ram: '32GB DDR5',
      storage: '2TB SSD'
    }
  },
  {
    id: '5',
    name: 'Kemar Studio Mate',
    price: 2100,
    category: 'Creative',
    description: 'A creator’s dream with a color-accurate 4K display and stylus support.',
    image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?q=80&w=800'],
    specs: { cpu: 'M2 Pro', gpu: '19-core GPU', ram: '32GB', storage: '1TB SSD' }
  },
  {
    id: '6',
    name: 'Kemar Carbon X1',
    price: 1599,
    category: 'Business',
    description: 'Ultra-durable carbon fiber chassis for the business traveler.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800'],
    specs: { cpu: 'Core i7 vPro', gpu: 'Iris Xe', ram: '16GB', storage: '512GB SSD' }
  },
  {
    id: '7',
    name: 'Kemar Blade 14',
    price: 2200,
    category: 'Gaming',
    description: 'Compact gaming powerhouse with a 165Hz display.',
    image: 'https://images.unsplash.com/photo-1544731612-de7f96afe55f?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1544731612-de7f96afe55f?q=80&w=800'],
    specs: { cpu: 'Ryzen 9 6900HX', gpu: 'RTX 3070 Ti', ram: '16GB', storage: '1TB SSD' }
  },
  {
    id: '8',
    name: 'Kemar Flow Z13',
    price: 1799,
    category: 'Gaming',
    description: 'Tablet portability with gaming laptop performance.',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=800'],
    specs: { cpu: 'Core i9-12900H', gpu: 'RTX 3050 Ti', ram: '16GB', storage: '1TB SSD' }
  },
  {
    id: '9',
    name: 'Kemar Aero 15',
    price: 1999,
    category: 'Creative',
    description: 'OLED visuals and pro-grade color accuracy.',
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=800'],
    specs: { cpu: 'Core i7-11800H', gpu: 'RTX 3070', ram: '32GB', storage: '1TB SSD' }
  },
  {
    id: '10',
    name: 'Kemar Swift 5',
    price: 999,
    category: 'Ultraportable',
    description: 'Antimicrobial coating and day-long battery life.',
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800'],
    specs: { cpu: 'Core i7-1165G7', gpu: 'Iris Xe', ram: '16GB', storage: '1TB SSD' }
  },
  {
    id: '11',
    name: 'Kemar XPS Plus',
    price: 2399,
    category: 'Business',
    description: 'The definitive windows laptop with an infinity edge display.',
    image: 'https://images.unsplash.com/photo-1593642632823-8f78536788c6?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1593642632823-8f78536788c6?q=80&w=800'],
    specs: { cpu: 'Core i9-13900H', gpu: 'RTX 4060', ram: '32GB', storage: '1TB SSD' }
  },
  {
    id: '12',
    name: 'Kemar Spectre x360',
    price: 1699,
    category: '2-in-1',
    description: 'Convertible design that adapts to your workflow.',
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=800'],
    specs: { cpu: 'Core i7-1255U', gpu: 'Iris Xe', ram: '16GB', storage: '1TB SSD' }
  },
  {
    id: '13',
    name: 'Kemar ROG Strix',
    price: 1899,
    category: 'Gaming',
    description: 'Bold styling and top-tier esports performance.',
    image: 'https://images.unsplash.com/photo-1592595896551-12b371d546d5?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1592595896551-12b371d546d5?q=80&w=800'],
    specs: { cpu: 'Ryzen 7 6800H', gpu: 'RTX 3060', ram: '16GB', storage: '1TB SSD' }
  },
  {
    id: '14',
    name: 'Kemar Gram 17',
    price: 1499,
    category: 'Ultraportable',
    description: 'Incredibly lightweight with a massive 17-inch screen.',
    image: 'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1587614382346-4ec70e388b28?q=80&w=800'],
    specs: { cpu: 'Core i7-1260P', gpu: 'Iris Xe', ram: '16GB', storage: '1TB SSD' }
  },
  {
    id: '15',
    name: 'Kemar MacBook Pro',
    price: 2499,
    category: 'Creative',
    description: 'The most powerful Creative laptop we have ever built (Concept).',
    image: 'https://images.unsplash.com/photo-1517336712462-83604a559882?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1517336712462-83604a559882?q=80&w=800'],
    specs: { cpu: 'M3 Max', gpu: '40-core GPU', ram: '64GB', storage: '2TB SSD' }
  },
  {
    id: '16',
    name: 'Kemar Surface Laptop',
    price: 1399,
    category: 'Business',
    description: 'Sleek, light, and optimized for the Microsoft ecosystem.',
    image: 'https://images.unsplash.com/photo-1512756290469-ec264b7fbf87?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1512756290469-ec264b7fbf87?q=80&w=800'],
    specs: { cpu: 'Core i5-1235U', gpu: 'Iris Xe', ram: '8GB', storage: '256GB SSD' }
  },
  {
    id: '17',
    name: 'Kemar Creator Z16',
    price: 2599,
    category: 'Creative',
    description: 'Golden ratio design with serious processing power.',
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800'],
    specs: { cpu: 'Core i9-11900H', gpu: 'RTX 3060', ram: '32GB', storage: '1TB SSD' }
  },
  {
    id: '18',
    name: 'Kemar ThinkPad X1',
    price: 1899,
    category: 'Business',
    description: 'The gold standard for business reliability.',
    image: 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=800'],
    specs: { cpu: 'Core i7-1185G7', gpu: 'Iris Xe', ram: '16GB', storage: '512GB SSD' }
  },
  {
    id: '19',
    name: 'Kemar Alienware m15',
    price: 2199,
    category: 'Gaming',
    description: 'Out of this world performance.',
    image: 'https://images.unsplash.com/photo-1593642702749-b7d2a804fbcf?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1593642702749-b7d2a804fbcf?q=80&w=800'],
    specs: { cpu: 'Ryzen 9 5900HX', gpu: 'RTX 3070', ram: '32GB', storage: '1TB SSD' }
  },
  {
    id: '20',
    name: 'Kemar Envylution',
    price: 1199,
    category: 'Student',
    description: 'Perfect balance of performance and price for students.',
    image: 'https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=800'],
    specs: { cpu: 'Core i5-1135G7', gpu: 'Iris Xe', ram: '16GB', storage: '512GB SSD' }
  }
];
