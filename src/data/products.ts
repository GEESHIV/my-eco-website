import { Product } from '../types';

export const products: Product[] = [
  // Men's Watches (20 products)
  {
    id: '1',
    name: 'Luxury Steel Chronograph',
    originalPrice: 4999,
    discountedPrice: 2999,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-time-47856.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Premium steel chronograph with elegant design and precision movement.',
    specifications: ['Stainless Steel Case', 'Water Resistant', 'Chronograph Function', '42mm Diameter']
  },
  {
    id: '2',
    name: 'Executive Black Steel Watch',
    originalPrice: 5999,
    discountedPrice: 3599,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-time-47856.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Sophisticated black steel watch perfect for business professionals.',
    specifications: ['Black Steel Case', 'Sapphire Crystal', 'Swiss Movement', '44mm Case']
  },
  {
    id: '3',
    name: 'Sport Titanium Watch',
    originalPrice: 7999,
    discountedPrice: 4799,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Lightweight titanium sports watch with advanced features.',
    specifications: ['Titanium Case', 'Water Proof 200m', 'GPS Tracking', '46mm Diameter']
  },
  {
    id: '4',
    name: 'Classic Blue Dial Watch',
    originalPrice: 3999,
    discountedPrice: 2399,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-time-47856.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Elegant blue dial watch with classic design elements.',
    specifications: ['Blue Dial', 'Stainless Steel', 'Date Display', '40mm Case']
  },
  {
    id: '5',
    name: 'Military Tactical Watch',
    originalPrice: 4499,
    discountedPrice: 2699,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Rugged military-style watch built for extreme conditions.',
    specifications: ['Military Grade', 'Shock Resistant', 'Night Vision', '45mm Case']
  },
  {
    id: '6',
    name: 'Automatic Skeleton Watch',
    originalPrice: 8999,
    discountedPrice: 5399,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-time-47856.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Mesmerizing automatic skeleton watch showcasing intricate mechanics.',
    specifications: ['Automatic Movement', 'Skeleton Dial', 'Leather Strap', '42mm Case']
  },
  {
    id: '7',
    name: 'Diver Professional Watch',
    originalPrice: 6999,
    discountedPrice: 4199,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Professional diving watch with unidirectional bezel.',
    specifications: ['Water Resistant 300m', 'Unidirectional Bezel', 'Luminous Hands', '44mm Case']
  },
  {
    id: '8',
    name: 'Vintage Pilot Watch',
    originalPrice: 5499,
    discountedPrice: 3299,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-time-47856.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Classic pilot watch inspired by aviation heritage.',
    specifications: ['Large Crown', 'Arabic Numerals', 'Leather Strap', '43mm Case']
  },
  {
    id: '9',
    name: 'Smart Hybrid Watch',
    originalPrice: 9999,
    discountedPrice: 5999,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Modern hybrid smartwatch combining traditional and digital features.',
    specifications: ['Smart Features', 'Fitness Tracking', 'Bluetooth', '44mm Case']
  },
  {
    id: '10',
    name: 'Racing Chronometer',
    originalPrice: 7499,
    discountedPrice: 4499,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-time-47856.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'High-precision racing chronometer for motorsport enthusiasts.',
    specifications: ['Tachymeter Scale', 'Chronograph', 'Carbon Fiber', '45mm Case']
  },
  {
    id: '11',
    name: 'Minimalist Steel Watch',
    originalPrice: 3499,
    discountedPrice: 2099,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-time-47856.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Clean minimalist design with premium steel construction.',
    specifications: ['Minimalist Design', 'Steel Mesh Strap', 'Slim Profile', '40mm Case']
  },
  {
    id: '12',
    name: 'GMT Traveler Watch',
    originalPrice: 8499,
    discountedPrice: 5099,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-time-47856.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'GMT function watch perfect for international travelers.',
    specifications: ['GMT Function', 'Dual Time Zone', 'Rotating Bezel', '42mm Case']
  },
  {
    id: '13',
    name: 'Luxury Gold Accent Watch',
    originalPrice: 12999,
    discountedPrice: 7799,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-time-47856.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Luxurious watch with gold accents and premium materials.',
    specifications: ['Gold Accents', 'Premium Materials', 'Swiss Made', '41mm Case']
  },
  {
    id: '14',
    name: 'Digital Sports Watch',
    originalPrice: 2999,
    discountedPrice: 1799,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Advanced digital sports watch with multiple functions.',
    specifications: ['Digital Display', 'Multiple Alarms', 'Stopwatch', '48mm Case']
  },
  {
    id: '15',
    name: 'Ceramic Bezel Watch',
    originalPrice: 9499,
    discountedPrice: 5699,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-time-47856.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Sophisticated watch with scratch-resistant ceramic bezel.',
    specifications: ['Ceramic Bezel', 'Scratch Resistant', 'Anti-Magnetic', '43mm Case']
  },
  {
    id: '16',
    name: 'Moonphase Complication',
    originalPrice: 15999,
    discountedPrice: 9599,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-time-47856.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Elegant moonphase complication with astronomical accuracy.',
    specifications: ['Moonphase Display', 'Automatic Movement', 'Leather Strap', '42mm Case']
  },
  {
    id: '17',
    name: 'Carbon Fiber Sport Watch',
    originalPrice: 6499,
    discountedPrice: 3899,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Ultra-lightweight carbon fiber construction for athletes.',
    specifications: ['Carbon Fiber Case', 'Ultra Light', 'Sport Functions', '46mm Case']
  },
  {
    id: '18',
    name: 'Vintage Bronze Watch',
    originalPrice: 4999,
    discountedPrice: 2999,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-time-47856.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Distinctive bronze case that develops unique patina over time.',
    specifications: ['Bronze Case', 'Patina Development', 'Vintage Style', '42mm Case']
  },
  {
    id: '19',
    name: 'Power Reserve Indicator',
    originalPrice: 11999,
    discountedPrice: 7199,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-time-47856.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Sophisticated automatic with power reserve indicator.',
    specifications: ['Power Reserve Display', '72-Hour Reserve', 'Automatic', '41mm Case']
  },
  {
    id: '20',
    name: 'Tactical Field Watch',
    originalPrice: 3999,
    discountedPrice: 2399,
    discount: 40,
    category: 'men',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Rugged field watch designed for outdoor adventures.',
    specifications: ['Field Watch', 'Compass Bezel', 'Nylon Strap', '44mm Case']
  },

  // Women's Watches (20 products)
  {
    id: '21',
    name: 'Rose Gold Elegance',
    originalPrice: 5999,
    discountedPrice: 3599,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Elegant rose gold watch designed for the modern woman.',
    specifications: ['Rose Gold Plated', 'Scratch Resistant', 'Water Resistant', '32mm Diameter']
  },
  {
    id: '22',
    name: 'Diamond Accent Watch',
    originalPrice: 8999,
    discountedPrice: 5399,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Luxurious watch with genuine diamond hour markers.',
    specifications: ['Diamond Markers', 'Mother of Pearl Dial', 'Steel Bracelet', '28mm Case']
  },
  {
    id: '23',
    name: 'Ceramic White Watch',
    originalPrice: 6999,
    discountedPrice: 4199,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Pure white ceramic watch with contemporary design.',
    specifications: ['White Ceramic', 'Hypoallergenic', 'Scratch Proof', '30mm Case']
  },
  {
    id: '24',
    name: 'Vintage Pearl Watch',
    originalPrice: 4999,
    discountedPrice: 2999,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Vintage-inspired watch with pearl-like finish.',
    specifications: ['Pearl Finish', 'Vintage Design', 'Leather Strap', '26mm Case']
  },
  {
    id: '25',
    name: 'Smart Fitness Watch',
    originalPrice: 7999,
    discountedPrice: 4799,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Smart fitness watch with health monitoring features.',
    specifications: ['Heart Rate Monitor', 'Step Counter', 'Sleep Tracking', '34mm Case']
  },
  {
    id: '26',
    name: 'Minimalist Silver Watch',
    originalPrice: 3999,
    discountedPrice: 2399,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Clean minimalist design in polished silver.',
    specifications: ['Silver Tone', 'Minimalist Dial', 'Mesh Bracelet', '28mm Case']
  },
  {
    id: '27',
    name: 'Butterfly Clasp Watch',
    originalPrice: 5499,
    discountedPrice: 3299,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Elegant watch with secure butterfly clasp closure.',
    specifications: ['Butterfly Clasp', 'Secure Closure', 'Polished Steel', '30mm Case']
  },
  {
    id: '28',
    name: 'Floral Pattern Watch',
    originalPrice: 4499,
    discountedPrice: 2699,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Delicate floral pattern design for feminine elegance.',
    specifications: ['Floral Pattern', 'Feminine Design', 'Leather Strap', '26mm Case']
  },
  {
    id: '29',
    name: 'Two-Tone Bracelet Watch',
    originalPrice: 6499,
    discountedPrice: 3899,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Sophisticated two-tone bracelet combining gold and silver.',
    specifications: ['Two-Tone Design', 'Gold & Silver', 'Bracelet Style', '32mm Case']
  },
  {
    id: '30',
    name: 'Crystal Bezel Watch',
    originalPrice: 7499,
    discountedPrice: 4499,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Glamorous watch with sparkling crystal-set bezel.',
    specifications: ['Crystal Bezel', 'Sparkling Design', 'Glamorous', '30mm Case']
  },
  {
    id: '31',
    name: 'Vintage Art Deco Watch',
    originalPrice: 8999,
    discountedPrice: 5399,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Art Deco inspired vintage design with geometric patterns.',
    specifications: ['Art Deco Style', 'Geometric Pattern', 'Vintage Inspired', '28mm Case']
  },
  {
    id: '32',
    name: 'Slim Profile Watch',
    originalPrice: 3499,
    discountedPrice: 2099,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Ultra-slim profile for comfortable all-day wear.',
    specifications: ['Ultra Slim', 'Comfortable Fit', 'Lightweight', '26mm Case']
  },
  {
    id: '33',
    name: 'Mother of Pearl Dial',
    originalPrice: 9999,
    discountedPrice: 5999,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Luxurious mother of pearl dial with iridescent beauty.',
    specifications: ['Mother of Pearl', 'Iridescent Dial', 'Luxury Finish', '32mm Case']
  },
  {
    id: '34',
    name: 'Charm Bracelet Watch',
    originalPrice: 4999,
    discountedPrice: 2999,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Playful charm bracelet style with decorative elements.',
    specifications: ['Charm Bracelet', 'Decorative Elements', 'Playful Design', '28mm Case']
  },
  {
    id: '35',
    name: 'Oval Case Watch',
    originalPrice: 5999,
    discountedPrice: 3599,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Elegant oval case shape for a distinctive look.',
    specifications: ['Oval Case', 'Distinctive Shape', 'Elegant Design', '30x26mm Case']
  },
  {
    id: '36',
    name: 'Mesh Band Watch',
    originalPrice: 4499,
    discountedPrice: 2699,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Contemporary mesh band for modern sophistication.',
    specifications: ['Mesh Band', 'Contemporary Style', 'Adjustable Fit', '30mm Case']
  },
  {
    id: '37',
    name: 'Colorful Enamel Watch',
    originalPrice: 3999,
    discountedPrice: 2399,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Vibrant enamel colors for a cheerful appearance.',
    specifications: ['Colorful Enamel', 'Vibrant Colors', 'Cheerful Design', '28mm Case']
  },
  {
    id: '38',
    name: 'Luxury Quartz Watch',
    originalPrice: 11999,
    discountedPrice: 7199,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Premium luxury quartz movement with Swiss precision.',
    specifications: ['Swiss Quartz', 'Luxury Movement', 'Premium Quality', '32mm Case']
  },
  {
    id: '39',
    name: 'Stackable Watch Set',
    originalPrice: 6999,
    discountedPrice: 4199,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Trendy stackable design for layered styling.',
    specifications: ['Stackable Design', 'Layered Style', 'Trendy Look', '26mm Case']
  },
  {
    id: '40',
    name: 'Evening Glamour Watch',
    originalPrice: 12999,
    discountedPrice: 7799,
    discount: 40,
    category: 'women',
    images: [
      'https://images.pexels.com/photos/1697211/pexels-photo-1697211.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697209/pexels-photo-1697209.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697210/pexels-photo-1697210.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697216/pexels-photo-1697216.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Glamorous evening watch perfect for special occasions.',
    specifications: ['Evening Glamour', 'Special Occasions', 'Glamorous Design', '30mm Case']
  },

  // Classic Watches (20 products)
  {
    id: '41',
    name: 'Heritage Leather Watch',
    originalPrice: 3499,
    discountedPrice: 2099,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Timeless leather watch perfect for any occasion.',
    specifications: ['Genuine Leather Strap', 'Analog Display', 'Japanese Movement', '40mm Case']
  },
  {
    id: '42',
    name: 'Roman Numeral Watch',
    originalPrice: 4999,
    discountedPrice: 2999,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Classic Roman numeral dial with traditional elegance.',
    specifications: ['Roman Numerals', 'Traditional Design', 'Leather Strap', '42mm Case']
  },
  {
    id: '43',
    name: 'Vintage Pocket Style',
    originalPrice: 5999,
    discountedPrice: 3599,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Vintage pocket watch inspired design for collectors.',
    specifications: ['Pocket Watch Style', 'Vintage Inspired', 'Chain Included', '45mm Case']
  },
  {
    id: '44',
    name: 'Dress Watch Gold',
    originalPrice: 7999,
    discountedPrice: 4799,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Elegant gold dress watch for formal occasions.',
    specifications: ['Gold Plated', 'Dress Watch', 'Formal Style', '38mm Case']
  },
  {
    id: '45',
    name: 'Minimalist Black Watch',
    originalPrice: 2999,
    discountedPrice: 1799,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-time-47856.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Sleek and minimalist black watch for the modern professional.',
    specifications: ['Black Steel Case', 'Minimalist Design', 'Precision Movement', '42mm Case']
  },
  {
    id: '46',
    name: 'Retro Square Watch',
    originalPrice: 4499,
    discountedPrice: 2699,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Retro square case design with vintage appeal.',
    specifications: ['Square Case', 'Retro Design', 'Vintage Appeal', '35x35mm Case']
  },
  {
    id: '47',
    name: 'Classic Chronograph',
    originalPrice: 8999,
    discountedPrice: 5399,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Traditional chronograph with classic three-subdial layout.',
    specifications: ['Chronograph Function', 'Three Subdials', 'Classic Layout', '42mm Case']
  },
  {
    id: '48',
    name: 'Gentleman\'s Watch',
    originalPrice: 6999,
    discountedPrice: 4199,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Distinguished gentleman\'s watch with refined details.',
    specifications: ['Refined Details', 'Gentleman Style', 'Distinguished Look', '40mm Case']
  },
  {
    id: '49',
    name: 'Art Nouveau Watch',
    originalPrice: 9999,
    discountedPrice: 5999,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Art Nouveau inspired design with flowing curves.',
    specifications: ['Art Nouveau Style', 'Flowing Curves', 'Artistic Design', '39mm Case']
  },
  {
    id: '50',
    name: 'Traditional Tank Watch',
    originalPrice: 11999,
    discountedPrice: 7199,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Iconic tank-style case with timeless rectangular design.',
    specifications: ['Tank Style', 'Rectangular Case', 'Timeless Design', '31x25mm Case']
  },
  {
    id: '51',
    name: 'Vintage Railway Watch',
    originalPrice: 5499,
    discountedPrice: 3299,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Railway-inspired vintage watch with bold numerals.',
    specifications: ['Railway Style', 'Bold Numerals', 'Vintage Inspired', '44mm Case']
  },
  {
    id: '52',
    name: 'Classic Moonphase',
    originalPrice: 13999,
    discountedPrice: 8399,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Classic moonphase complication with traditional styling.',
    specifications: ['Moonphase Display', 'Traditional Styling', 'Classic Complication', '42mm Case']
  },
  {
    id: '53',
    name: 'Heritage Pilot Watch',
    originalPrice: 7499,
    discountedPrice: 4499,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Heritage pilot watch with aviation-inspired design.',
    specifications: ['Aviation Inspired', 'Heritage Design', 'Pilot Style', '43mm Case']
  },
  {
    id: '54',
    name: 'Classic Dress Watch',
    originalPrice: 4999,
    discountedPrice: 2999,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Timeless dress watch perfect for formal occasions.',
    specifications: ['Dress Watch', 'Formal Style', 'Timeless Design', '38mm Case']
  },
  {
    id: '55',
    name: 'Vintage Diver Watch',
    originalPrice: 8499,
    discountedPrice: 5099,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Vintage-inspired diver with classic proportions.',
    specifications: ['Vintage Diver', 'Classic Proportions', 'Water Resistant', '40mm Case']
  },
  {
    id: '56',
    name: 'Classic Field Watch',
    originalPrice: 3999,
    discountedPrice: 2399,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Classic field watch with military heritage.',
    specifications: ['Field Watch', 'Military Heritage', 'Classic Design', '38mm Case']
  },
  {
    id: '57',
    name: 'Bauhaus Style Watch',
    originalPrice: 6499,
    discountedPrice: 3899,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Bauhaus-inspired design with clean geometric lines.',
    specifications: ['Bauhaus Style', 'Geometric Lines', 'Clean Design', '40mm Case']
  },
  {
    id: '58',
    name: 'Classic GMT Watch',
    originalPrice: 9999,
    discountedPrice: 5999,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Classic GMT watch with dual time zone functionality.',
    specifications: ['GMT Function', 'Dual Time Zone', 'Classic Style', '42mm Case']
  },
  {
    id: '59',
    name: 'Vintage Regulator',
    originalPrice: 12999,
    discountedPrice: 7799,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Vintage regulator style with separate hour and minute displays.',
    specifications: ['Regulator Style', 'Separate Displays', 'Vintage Design', '44mm Case']
  },
  {
    id: '60',
    name: 'Classic Skeleton Watch',
    originalPrice: 15999,
    discountedPrice: 9599,
    discount: 40,
    category: 'classic',
    images: [
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Classic skeleton watch showcasing mechanical movement.',
    specifications: ['Skeleton Dial', 'Mechanical Movement', 'Classic Style', '42mm Case']
  },

  // Trending Watches (20 products)
  {
    id: '61',
    name: 'Smart Hybrid Pro',
    originalPrice: 9999,
    discountedPrice: 5999,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Advanced smart hybrid with fitness tracking and notifications.',
    specifications: ['Smart Features', 'Fitness Tracking', 'Notifications', '44mm Case']
  },
  {
    id: '62',
    name: 'Neon Digital Watch',
    originalPrice: 2999,
    discountedPrice: 1799,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Vibrant neon digital display with customizable colors.',
    specifications: ['Neon Display', 'Customizable Colors', 'Digital Features', '46mm Case']
  },
  {
    id: '63',
    name: 'Transparent Case Watch',
    originalPrice: 7999,
    discountedPrice: 4799,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Futuristic transparent case showcasing internal components.',
    specifications: ['Transparent Case', 'Futuristic Design', 'Visible Movement', '42mm Case']
  },
  {
    id: '64',
    name: 'RGB LED Watch',
    originalPrice: 4999,
    discountedPrice: 2999,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Dynamic RGB LED display with multiple color modes.',
    specifications: ['RGB LED Display', 'Multiple Modes', 'Dynamic Colors', '45mm Case']
  },
  {
    id: '65',
    name: 'Holographic Dial Watch',
    originalPrice: 6999,
    discountedPrice: 4199,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Mesmerizing holographic dial that changes with light.',
    specifications: ['Holographic Dial', 'Light Reactive', 'Mesmerizing Effect', '43mm Case']
  },
  {
    id: '66',
    name: 'Solar Powered Watch',
    originalPrice: 8999,
    discountedPrice: 5399,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Eco-friendly solar powered watch with unlimited battery.',
    specifications: ['Solar Powered', 'Eco-Friendly', 'Unlimited Battery', '44mm Case']
  },
  {
    id: '67',
    name: 'Magnetic Levitation',
    originalPrice: 12999,
    discountedPrice: 7799,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Revolutionary magnetic levitation display technology.',
    specifications: ['Magnetic Levitation', 'Revolutionary Tech', 'Floating Display', '46mm Case']
  },
  {
    id: '68',
    name: 'Voice Control Watch',
    originalPrice: 11999,
    discountedPrice: 7199,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Advanced voice control with AI assistant integration.',
    specifications: ['Voice Control', 'AI Assistant', 'Advanced Features', '45mm Case']
  },
  {
    id: '69',
    name: 'Gesture Control Watch',
    originalPrice: 10999,
    discountedPrice: 6599,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Innovative gesture control for hands-free operation.',
    specifications: ['Gesture Control', 'Hands-Free', 'Innovative Tech', '44mm Case']
  },
  {
    id: '70',
    name: 'Biometric Security Watch',
    originalPrice: 13999,
    discountedPrice: 8399,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Advanced biometric security with fingerprint recognition.',
    specifications: ['Biometric Security', 'Fingerprint Recognition', 'Advanced Security', '46mm Case']
  },
  {
    id: '71',
    name: 'Wireless Charging Watch',
    originalPrice: 8999,
    discountedPrice: 5399,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Convenient wireless charging with fast charge technology.',
    specifications: ['Wireless Charging', 'Fast Charge', 'Convenient', '44mm Case']
  },
  {
    id: '72',
    name: 'Modular Design Watch',
    originalPrice: 9999,
    discountedPrice: 5999,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Customizable modular design with interchangeable components.',
    specifications: ['Modular Design', 'Interchangeable Parts', 'Customizable', '45mm Case']
  },
  {
    id: '73',
    name: 'Health Monitor Pro',
    originalPrice: 12999,
    discountedPrice: 7799,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Comprehensive health monitoring with medical-grade sensors.',
    specifications: ['Health Monitoring', 'Medical Grade', 'Comprehensive', '46mm Case']
  },
  {
    id: '74',
    name: 'AR Display Watch',
    originalPrice: 15999,
    discountedPrice: 9599,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Cutting-edge augmented reality display technology.',
    specifications: ['AR Display', 'Augmented Reality', 'Cutting Edge', '48mm Case']
  },
  {
    id: '75',
    name: 'Cryptocurrency Watch',
    originalPrice: 7999,
    discountedPrice: 4799,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Blockchain-enabled watch with cryptocurrency wallet.',
    specifications: ['Blockchain Enabled', 'Crypto Wallet', 'Digital Currency', '44mm Case']
  },
  {
    id: '76',
    name: 'AI Learning Watch',
    originalPrice: 14999,
    discountedPrice: 8999,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'AI-powered learning algorithms adapt to your lifestyle.',
    specifications: ['AI Learning', 'Adaptive Algorithms', 'Lifestyle Adaptation', '46mm Case']
  },
  {
    id: '77',
    name: 'Projection Display Watch',
    originalPrice: 16999,
    discountedPrice: 10199,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Revolutionary projection display for enhanced visibility.',
    specifications: ['Projection Display', 'Enhanced Visibility', 'Revolutionary', '48mm Case']
  },
  {
    id: '78',
    name: 'Quantum Processor Watch',
    originalPrice: 19999,
    discountedPrice: 11999,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Next-generation quantum processor for ultimate performance.',
    specifications: ['Quantum Processor', 'Ultimate Performance', 'Next Generation', '50mm Case']
  },
  {
    id: '79',
    name: 'Neural Interface Watch',
    originalPrice: 24999,
    discountedPrice: 14999,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Futuristic neural interface for direct brain communication.',
    specifications: ['Neural Interface', 'Brain Communication', 'Futuristic Tech', '52mm Case']
  },
  {
    id: '80',
    name: 'Hologram Watch',
    originalPrice: 29999,
    discountedPrice: 17999,
    discount: 40,
    category: 'trending',
    images: [
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Ultimate holographic display technology from the future.',
    specifications: ['Holographic Display', 'Future Technology', 'Ultimate Innovation', '54mm Case']
  },

  // Partywear Watches (20 products)
  {
    id: '81',
    name: 'Diamond Luxury Watch',
    originalPrice: 15999,
    discountedPrice: 9599,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Luxury diamond-encrusted watch perfect for special occasions.',
    specifications: ['Diamond Encrusted', 'Luxury Design', 'Special Occasions', '40mm Case']
  },
  {
    id: '82',
    name: 'Gold Plated Elegance',
    originalPrice: 12999,
    discountedPrice: 7799,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Elegant gold-plated watch for glamorous evenings.',
    specifications: ['Gold Plated', 'Elegant Design', 'Glamorous', '42mm Case']
  },
  {
    id: '83',
    name: 'Crystal Bezel Party Watch',
    originalPrice: 8999,
    discountedPrice: 5399,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Sparkling crystal bezel watch for party occasions.',
    specifications: ['Crystal Bezel', 'Sparkling Design', 'Party Ready', '38mm Case']
  },
  {
    id: '84',
    name: 'Rose Gold Glamour',
    originalPrice: 11999,
    discountedPrice: 7199,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Glamorous rose gold watch for sophisticated events.',
    specifications: ['Rose Gold', 'Glamorous Style', 'Sophisticated', '36mm Case']
  },
  {
    id: '85',
    name: 'Cocktail Hour Watch',
    originalPrice: 9999,
    discountedPrice: 5999,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Perfect cocktail hour watch with elegant styling.',
    specifications: ['Cocktail Style', 'Elegant Styling', 'Evening Wear', '34mm Case']
  },
  {
    id: '86',
    name: 'Formal Gala Watch',
    originalPrice: 13999,
    discountedPrice: 8399,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Formal gala watch for black-tie events.',
    specifications: ['Formal Gala', 'Black-Tie Ready', 'Prestigious', '40mm Case']
  },
  {
    id: '87',
    name: 'Champagne Celebration',
    originalPrice: 10999,
    discountedPrice: 6599,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Champagne-colored watch for celebration moments.',
    specifications: ['Champagne Color', 'Celebration Ready', 'Festive', '38mm Case']
  },
  {
    id: '88',
    name: 'VIP Exclusive Watch',
    originalPrice: 18999,
    discountedPrice: 11399,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Exclusive VIP watch for the most prestigious events.',
    specifications: ['VIP Exclusive', 'Prestigious Events', 'Limited Edition', '42mm Case']
  },
  {
    id: '89',
    name: 'Red Carpet Watch',
    originalPrice: 16999,
    discountedPrice: 10199,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Red carpet ready watch for celebrity-style glamour.',
    specifications: ['Red Carpet Ready', 'Celebrity Style', 'Glamorous', '40mm Case']
  },
  {
    id: '90',
    name: 'Anniversary Special',
    originalPrice: 14999,
    discountedPrice: 8999,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Special anniversary edition with romantic details.',
    specifications: ['Anniversary Edition', 'Romantic Details', 'Special Occasion', '36mm Case']
  },
  {
    id: '91',
    name: 'Midnight Gala Watch',
    originalPrice: 12999,
    discountedPrice: 7799,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Midnight black gala watch with sophisticated appeal.',
    specifications: ['Midnight Black', 'Sophisticated Appeal', 'Gala Ready', '41mm Case']
  },
  {
    id: '92',
    name: 'Platinum Elite Watch',
    originalPrice: 22999,
    discountedPrice: 13799,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Elite platinum watch for the most exclusive gatherings.',
    specifications: ['Platinum Elite', 'Exclusive Gatherings', 'Premium Quality', '43mm Case']
  },
  {
    id: '93',
    name: 'Opera House Watch',
    originalPrice: 11999,
    discountedPrice: 7199,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Opera house inspired watch for cultural events.',
    specifications: ['Opera Inspired', 'Cultural Events', 'Artistic Design', '39mm Case']
  },
  {
    id: '94',
    name: 'Ballroom Dancing Watch',
    originalPrice: 9999,
    discountedPrice: 5999,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Elegant ballroom dancing watch with graceful design.',
    specifications: ['Ballroom Style', 'Graceful Design', 'Dancing Ready', '35mm Case']
  },
  {
    id: '95',
    name: 'Casino Royale Watch',
    originalPrice: 17999,
    discountedPrice: 10799,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Casino royale inspired watch for high-stakes events.',
    specifications: ['Casino Royale', 'High-Stakes Events', 'Luxury Gaming', '42mm Case']
  },
  {
    id: '96',
    name: 'Masquerade Ball Watch',
    originalPrice: 13999,
    discountedPrice: 8399,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Mysterious masquerade ball watch with intricate details.',
    specifications: ['Masquerade Style', 'Intricate Details', 'Mysterious', '38mm Case']
  },
  {
    id: '97',
    name: 'Yacht Club Regatta',
    originalPrice: 15999,
    discountedPrice: 9599,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Yacht club regatta watch for nautical elegance.',
    specifications: ['Yacht Club Style', 'Nautical Elegance', 'Regatta Ready', '44mm Case']
  },
  {
    id: '98',
    name: 'Charity Gala Watch',
    originalPrice: 12999,
    discountedPrice: 7799,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Charity gala watch combining elegance with purpose.',
    specifications: ['Charity Gala', 'Elegant Purpose', 'Philanthropic', '40mm Case']
  },
  {
    id: '99',
    name: 'New Year\'s Eve Watch',
    originalPrice: 11999,
    discountedPrice: 7199,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'New Year\'s Eve celebration watch with festive sparkle.',
    specifications: ['New Year\'s Eve', 'Festive Sparkle', 'Celebration Ready', '37mm Case']
  },
  {
    id: '100',
    name: 'Wedding Reception Watch',
    originalPrice: 19999,
    discountedPrice: 11999,
    discount: 40,
    category: 'partywear',
    images: [
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697199/pexels-photo-1697199.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697200/pexels-photo-1697200.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697201/pexels-photo-1697201.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Perfect wedding reception watch for the most special day.',
    specifications: ['Wedding Reception', 'Special Day', 'Romantic Elegance', '36mm Case']
  },

  // Kids Watches (20 products)
  {
    id: '101',
    name: 'Superhero Digital Watch',
    originalPrice: 1999,
    discountedPrice: 1199,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Fun superhero themed digital watch for young heroes.',
    specifications: ['Superhero Theme', 'Digital Display', 'Kid Friendly', '32mm Case']
  },
  {
    id: '102',
    name: 'Princess Pink Watch',
    originalPrice: 1799,
    discountedPrice: 1079,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Beautiful princess-themed pink watch for little princesses.',
    specifications: ['Princess Theme', 'Pink Color', 'Beautiful Design', '30mm Case']
  },
  {
    id: '103',
    name: 'Cartoon Character Watch',
    originalPrice: 1599,
    discountedPrice: 959,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Adorable cartoon character watch that kids will love.',
    specifications: ['Cartoon Characters', 'Adorable Design', 'Kid Approved', '28mm Case']
  },
  {
    id: '104',
    name: 'Learning Time Watch',
    originalPrice: 2199,
    discountedPrice: 1319,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Educational watch that helps kids learn to tell time.',
    specifications: ['Educational', 'Time Learning', 'Kid Friendly', '34mm Case']
  },
  {
    id: '105',
    name: 'Sports Activity Watch',
    originalPrice: 2499,
    discountedPrice: 1499,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Active sports watch for energetic kids who love to play.',
    specifications: ['Sports Design', 'Active Kids', 'Durable Build', '36mm Case']
  },
  {
    id: '106',
    name: 'Glow in Dark Watch',
    originalPrice: 1899,
    discountedPrice: 1139,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Exciting glow-in-the-dark watch for nighttime adventures.',
    specifications: ['Glow in Dark', 'Night Adventures', 'Exciting Feature', '32mm Case']
  },
  {
    id: '107',
    name: 'Animal Friends Watch',
    originalPrice: 1699,
    discountedPrice: 1019,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Cute animal friends watch featuring favorite animal characters.',
    specifications: ['Animal Friends', 'Cute Characters', 'Kid Favorite', '30mm Case']
  },
  {
    id: '108',
    name: 'Rainbow Colors Watch',
    originalPrice: 1799,
    discountedPrice: 1079,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Vibrant rainbow colored watch that brightens any day.',
    specifications: ['Rainbow Colors', 'Vibrant Design', 'Cheerful', '31mm Case']
  },
  {
    id: '109',
    name: 'Space Explorer Watch',
    originalPrice: 2199,
    discountedPrice: 1319,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Space explorer themed watch for future astronauts.',
    specifications: ['Space Theme', 'Explorer Design', 'Future Astronauts', '33mm Case']
  },
  {
    id: '110',
    name: 'Dinosaur Adventure Watch',
    originalPrice: 1999,
    discountedPrice: 1199,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Exciting dinosaur adventure watch for prehistoric fun.',
    specifications: ['Dinosaur Theme', 'Adventure Ready', 'Prehistoric Fun', '34mm Case']
  },
  {
    id: '111',
    name: 'Fairy Tale Watch',
    originalPrice: 1699,
    discountedPrice: 1019,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Magical fairy tale watch that brings stories to life.',
    specifications: ['Fairy Tale Theme', 'Magical Stories', 'Enchanting', '29mm Case']
  },
  {
    id: '112',
    name: 'Ocean Adventure Watch',
    originalPrice: 2099,
    discountedPrice: 1259,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Ocean adventure watch for little marine explorers.',
    specifications: ['Ocean Theme', 'Marine Explorer', 'Water Resistant', '32mm Case']
  },
  {
    id: '113',
    name: 'Music Lover Watch',
    originalPrice: 1899,
    discountedPrice: 1139,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Musical themed watch for kids who love music and rhythm.',
    specifications: ['Music Theme', 'Rhythm Lover', 'Musical Notes', '31mm Case']
  },
  {
    id: '114',
    name: 'Robot Friend Watch',
    originalPrice: 2299,
    discountedPrice: 1379,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Futuristic robot friend watch with interactive features.',
    specifications: ['Robot Theme', 'Interactive Features', 'Futuristic', '35mm Case']
  },
  {
    id: '115',
    name: 'Flower Garden Watch',
    originalPrice: 1599,
    discountedPrice: 959,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Beautiful flower garden watch with blooming designs.',
    specifications: ['Flower Garden', 'Blooming Design', 'Beautiful', '28mm Case']
  },
  {
    id: '116',
    name: 'Adventure Explorer Watch',
    originalPrice: 2399,
    discountedPrice: 1439,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Adventure explorer watch with compass and outdoor features.',
    specifications: ['Adventure Explorer', 'Compass Feature', 'Outdoor Ready', '36mm Case']
  },
  {
    id: '117',
    name: 'Magic Castle Watch',
    originalPrice: 1799,
    discountedPrice: 1079,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Enchanting magic castle watch for imaginative play.',
    specifications: ['Magic Castle', 'Imaginative Play', 'Enchanting', '30mm Case']
  },
  {
    id: '118',
    name: 'Racing Car Watch',
    originalPrice: 2199,
    discountedPrice: 1319,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Fast racing car watch for speed-loving kids.',
    specifications: ['Racing Car', 'Speed Lover', 'Fast Design', '33mm Case']
  },
  {
    id: '119',
    name: 'Jungle Safari Watch',
    originalPrice: 1999,
    discountedPrice: 1199,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Wild jungle safari watch for nature-loving adventurers.',
    specifications: ['Jungle Safari', 'Nature Lover', 'Wild Adventure', '32mm Case']
  },
  {
    id: '120',
    name: 'Birthday Party Watch',
    originalPrice: 1699,
    discountedPrice: 1019,
    discount: 40,
    category: 'kids',
    images: [
      'https://images.pexels.com/photos/1697180/pexels-photo-1697180.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697177/pexels-photo-1697177.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697179/pexels-photo-1697179.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697181/pexels-photo-1697181.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Festive birthday party watch perfect for celebrations.',
    specifications: ['Birthday Party', 'Festive Design', 'Celebration Ready', '29mm Case']
  },

  // Students Watches (20 products)
  {
    id: '121',
    name: 'Study Buddy Watch',
    originalPrice: 2999,
    discountedPrice: 1799,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Perfect study companion with timer and reminder features.',
    specifications: ['Study Timer', 'Reminder Alerts', 'Student Friendly', '38mm Case']
  },
  {
    id: '122',
    name: 'Campus Life Watch',
    originalPrice: 3499,
    discountedPrice: 2099,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Stylish campus life watch for active students.',
    specifications: ['Campus Style', 'Active Lifestyle', 'Durable Design', '40mm Case']
  },
  {
    id: '123',
    name: 'Exam Countdown Watch',
    originalPrice: 2799,
    discountedPrice: 1679,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Exam countdown watch to help manage study schedules.',
    specifications: ['Countdown Timer', 'Study Schedule', 'Exam Ready', '39mm Case']
  },
  {
    id: '124',
    name: 'Budget Smart Watch',
    originalPrice: 3999,
    discountedPrice: 2399,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Affordable smart watch with essential features for students.',
    specifications: ['Budget Friendly', 'Smart Features', 'Essential Functions', '42mm Case']
  },
  {
    id: '125',
    name: 'Library Silent Watch',
    originalPrice: 2499,
    discountedPrice: 1499,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Silent vibration watch perfect for library study sessions.',
    specifications: ['Silent Mode', 'Vibration Alerts', 'Library Friendly', '36mm Case']
  },
  {
    id: '126',
    name: 'Graduation Gift Watch',
    originalPrice: 4999,
    discountedPrice: 2999,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Perfect graduation gift watch to mark academic achievements.',
    specifications: ['Graduation Gift', 'Achievement Marker', 'Memorable', '41mm Case']
  },
  {
    id: '127',
    name: 'Scholarship Winner Watch',
    originalPrice: 3799,
    discountedPrice: 2279,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Celebrate academic excellence with this scholarship winner watch.',
    specifications: ['Academic Excellence', 'Scholarship Worthy', 'Achievement', '40mm Case']
  },
  {
    id: '128',
    name: 'Dorm Room Watch',
    originalPrice: 2299,
    discountedPrice: 1379,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Compact dorm room friendly watch with essential features.',
    specifications: ['Dorm Friendly', 'Compact Design', 'Essential Features', '37mm Case']
  },
  {
    id: '129',
    name: 'Class Schedule Watch',
    originalPrice: 3199,
    discountedPrice: 1919,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Class schedule watch with multiple alarms for different subjects.',
    specifications: ['Class Schedule', 'Multiple Alarms', 'Subject Reminders', '39mm Case']
  },
  {
    id: '130',
    name: 'Internship Professional',
    originalPrice: 4499,
    discountedPrice: 2699,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Professional watch perfect for internships and job interviews.',
    specifications: ['Professional Look', 'Internship Ready', 'Interview Appropriate', '41mm Case']
  },
  {
    id: '131',
    name: 'Student Athlete Watch',
    originalPrice: 3999,
    discountedPrice: 2399,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Durable student athlete watch for sports and academics.',
    specifications: ['Student Athlete', 'Sports Ready', 'Academic Balance', '43mm Case']
  },
  {
    id: '132',
    name: 'Late Night Study Watch',
    originalPrice: 2799,
    discountedPrice: 1679,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Night-friendly watch with backlight for late study sessions.',
    specifications: ['Night Friendly', 'Backlight Feature', 'Late Study', '38mm Case']
  },
  {
    id: '133',
    name: 'Group Project Watch',
    originalPrice: 3299,
    discountedPrice: 1979,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Collaborative group project watch with team coordination features.',
    specifications: ['Group Projects', 'Team Coordination', 'Collaborative', '40mm Case']
  },
  {
    id: '134',
    name: 'Finals Week Survivor',
    originalPrice: 2999,
    discountedPrice: 1799,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Finals week survivor watch to help manage exam stress.',
    specifications: ['Finals Week', 'Stress Management', 'Exam Support', '39mm Case']
  },
  {
    id: '135',
    name: 'Semester Planner Watch',
    originalPrice: 3699,
    discountedPrice: 2219,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Comprehensive semester planner watch for academic organization.',
    specifications: ['Semester Planner', 'Academic Organization', 'Comprehensive', '41mm Case']
  },
  {
    id: '136',
    name: 'Coffee Shop Study Watch',
    originalPrice: 2599,
    discountedPrice: 1559,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Casual coffee shop study watch for relaxed learning environments.',
    specifications: ['Coffee Shop Style', 'Casual Learning', 'Relaxed Environment', '37mm Case']
  },
  {
    id: '137',
    name: 'Honor Roll Watch',
    originalPrice: 4299,
    discountedPrice: 2579,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Honor roll achievement watch for academic excellence recognition.',
    specifications: ['Honor Roll', 'Academic Excellence', 'Achievement Recognition', '42mm Case']
  },
  {
    id: '138',
    name: 'Study Abroad Watch',
    originalPrice: 5999,
    discountedPrice: 3599,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'International study abroad watch with world time features.',
    specifications: ['Study Abroad', 'World Time', 'International', '44mm Case']
  },
  {
    id: '139',
    name: 'Dean\'s List Watch',
    originalPrice: 4799,
    discountedPrice: 2879,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Prestigious Dean\'s List watch for top academic performers.',
    specifications: ['Dean\'s List', 'Top Performer', 'Prestigious', '43mm Case']
  },
  {
    id: '140',
    name: 'Future Leader Watch',
    originalPrice: 5499,
    discountedPrice: 3299,
    discount: 40,
    category: 'students',
    images: [
      'https://images.pexels.com/photos/1438476/pexels-photo-1438476.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697183/pexels-photo-1697183.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
      'https://images.pexels.com/photos/1697202/pexels-photo-1697202.jpeg?auto=compress&cs=tinysrgb&w=400'
    ],
    description: 'Future leader watch for students destined for greatness.',
    specifications: ['Future Leader', 'Leadership Potential', 'Destined for Greatness', '45mm Case']
  }
];

export const categories = [
  { id: 'all', name: 'All', key: 'all' },
  { id: 'men', name: "Men's", key: 'men' },
  { id: 'women', name: "Women's", key: 'women' },
  { id: 'classic', name: 'Classic', key: 'classic' },
  { id: 'trending', name: 'Trending', key: 'trending' },
  { id: 'partywear', name: 'Partywear', key: 'partywear' },
  { id: 'kids', name: 'Kids', key: 'kids' },
  { id: 'students', name: 'Students', key: 'students' }
];