import { Product } from './types';

export const popularProducts: Product[] = [
  {
    id: 1,
    name: 'ApexBook Air 14',
    subtitle: 'Intel i7 • 16GB • 512GB SSD',
    price: 89990,
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600',
    category: 'computer',
  },
  {
    id: 2,
    name: 'Nebula 32" Curved',
    subtitle: '165Hz • QHD • HDR10',
    price: 27499,
    image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'computer',
  },
  {
    id: 3,
    name: 'EchoPods Pro',
    subtitle: 'ANC • 40h Battery',
    price: 8999,
    image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'accessories',
  },
  {
    id: 4,
    name: 'Photon X5 DSLR',
    subtitle: '24MP • 4K Video',
    price: 54990,
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'accessories',
  },
  {
    id: 5,
    name: 'ProTab Ultra 12',
    subtitle: '12.4" AMOLED • S-Pen',
    price: 64999,
    image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'accessories',
  },
  {
    id: 6,
    name: 'ArcBook Pro 16',
    subtitle: 'M3 Pro • 32GB • 1TB',
    price: 199990,
    image: 'https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'computer',
  },
];

export const bestSellingProducts: Product[] = [
  {
    id: 7,
    name: 'KeyForge 75',
    subtitle: 'Mechanical • RGB • TKL',
    price: 5499,
    image: 'https://images.pexels.com/photos/1714205/pexels-photo-1714205.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'accessories',
  },
  {
    id: 8,
    name: 'Nova One 5G',
    subtitle: '6.7" AMOLED • 108MP',
    price: 22990,
    image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'brand',
  },
  {
    id: 9,
    name: 'SwiftDrive 1TB',
    subtitle: 'NVMe SSD • 7000MB/s',
    price: 6799,
    image: 'https://images.pexels.com/photos/117729/pexels-photo-117729.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'computer',
  },
  {
    id: 10,
    name: 'Pulse Watch S',
    subtitle: 'AMOLED • GPS • 5ATM',
    price: 9499,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'accessories',
  },
  {
    id: 11,
    name: 'Glide VX Mouse',
    subtitle: '25K DPI • Wireless • RGB',
    price: 3299,
    image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'accessories',
  },
  {
    id: 12,
    name: 'SoundBar X900',
    subtitle: 'Dolby Atmos • 400W',
    price: 18990,
    image: 'https://images.pexels.com/photos/1591/technology-music-sound-things.jpg?auto=compress&cs=tinysrgb&w=600',
    category: 'accessories',
  },
  {
    id: 13,
    name: 'IronCase Pro',
    subtitle: 'ATX Tower • Tempered Glass',
    price: 7999,
    image: 'https://images.pexels.com/photos/1038916/pexels-photo-1038916.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'computer',
  },
];

export const allProducts: Product[] = [...popularProducts, ...bestSellingProducts];

export const brands = [
  { id: 1, name: 'ApexTech', logo: 'AT', color: '#2563eb' },
  { id: 2, name: 'NovaMobile', logo: 'NM', color: '#0891b2' },
  { id: 3, name: 'Photon Optics', logo: 'PO', color: '#059669' },
  { id: 4, name: 'EchoSound', logo: 'ES', color: '#d97706' },
  { id: 5, name: 'SwiftStorage', logo: 'SS', color: '#dc2626' },
  { id: 6, name: 'GlidePeripherals', logo: 'GP', color: '#7c3aed' },
  { id: 7, name: 'PulseWear', logo: 'PW', color: '#0d9488' },
  { id: 8, name: 'ArcSystems', logo: 'AS', color: '#b45309' },
];
