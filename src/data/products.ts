import { Product } from '../types';

import heroBag from '../assets/images/aether_hero_bag_1779575403418.png';
import trenchCoat from '../assets/images/aether_trench_34_1779575428365.png';
import fragrance from '../assets/images/aether_fragrance_1779575451951.png';
import eyewear from '../assets/images/aether_eyewear_1779575475215.png';

export const PRODUCTS: Product[] = [
  {
    id: 'aether-m01-bag',
    name: 'M-01 VOYAGER BAG',
    category: 'Leather Goods',
    price: 3250,
    image: heroBag,
    description: 'A monument of architectural shape. Hand-formed from grade-A French full-grain calfskin with reinforced matte black hardware.',
    details: [
      'Grained calfskin leather exterior feels highly robust',
      'Structural base with protective custom steel feet',
      'Fully lined with premium Italian suede',
      'Dreadnought-grade double-stitching details throughout',
      'Internal zippered security pouch with solid brass tags',
      'Handcrafted in our signature Milanese atelier'
    ],
    fabrication: '100% French Grade-A Calfskin Leather, Italian Suede lining',
    colors: [
      { name: 'Matte Obsidian', hex: '#0B0B0C' },
      { name: 'Ashen Alabaster', hex: '#EAE6E1' },
      { name: 'Studio Khaki', hex: '#8C8275' }
    ],
    sizes: ['OS'],
    hasCustomization: true,
    sku: 'AE-M01-OBS-OS'
  },
  {
    id: 'aether-t03-trench',
    name: 'T-03 COUTURE TRENCH',
    category: 'Outerwear',
    price: 4800,
    image: trenchCoat,
    description: 'An avant-garde interpretation of modern tailoring. Sculptural high-neck collar, oversized shoulders, and an elegant technical cinch-belt.',
    details: [
      'Heavy drape double-weave Australian Merino wool blend',
      'Storm-proof water-repellent eco-finish treatment',
      'Structured shoulder line with internal lightweight pads',
      'Concealed double-breasted custom horn buttons',
      'Deep vertical slit back vent for dramatic fluid motion',
      'Individually tailored in Paris, France'
    ],
    fabrication: '85% Australian Merino Wool, 15% High-tech Nylon Twill',
    colors: [
      { name: 'Onyx Navy', hex: '#111317' },
      { name: 'Atelier Charcoal', hex: '#2C2D31' },
      { name: 'Alabaster Ivory', hex: '#F0EFEA' }
    ],
    sizes: ['46 (S)', '48 (M)', '50 (L)', '52 (XL)'],
    hasCustomization: false,
    sku: 'AE-T03-ONX-48'
  },
  {
    id: 'aether-g09-glasses',
    name: 'G-09 TITANIUM SHIELD',
    category: 'Eyewear',
    price: 950,
    image: eyewear,
    description: 'Ultra-thin Japanese titanium frames engineered with an architectural double-bridge. Designed with polarized midnight-black lenses.',
    details: [
      'Crafted entirely from aerospace-grade beta titanium',
      'Extremely lightweight frame (only 12 grams total)',
      '100% UVA/UVB protection with 9-layer anti-reflective coating',
      'Custom ergonomic pure titanium wire nose pads',
      'Polished and micro-engraved by hand in Sabae, Japan',
      'Includes modular recycled aluminum carry vault'
    ],
    fabrication: '100% Pure Japanese Titanium, Polarized Nylon Lenses',
    colors: [
      { name: 'Sable Titanium', hex: '#1C1C1E' },
      { name: 'Burnished Platinum', hex: '#D7D8DA' },
      { name: 'Bordeaux Bronze', hex: '#4E2D23' }
    ],
    sizes: ['Standard'],
    hasCustomization: true,
    sku: 'AE-G09-TIT-ST'
  },
  {
    id: 'aether-f07-noir',
    name: 'F-07 AMBRE OBSIDIEN',
    category: 'Fine Fragrance',
    price: 360,
    image: fragrance,
    description: 'An olfactory soundscape. Notes of raw charred cedarwood, rich baltic amber, and cold rain-soaked elements reflecting off midnight city streets.',
    details: [
      'Highly concentrated parfum extract (32% concentration)',
      'Top: Black cardamom, cold ozone, crushed pepper',
      'Heart: Burnt papyrus, dry cedar wood, incense ash',
      'Base: Baltic amber, raw patchouli, black suede',
      'Housed in heavy-weight hand-cut crystalline vessel',
      'Bottled in Grasse, France'
    ],
    fabrication: 'Alcohol Denat., Fragrance Extrait (Burnt Cedar, Amber Dust)',
    colors: [
      { name: 'Ambre Gold', hex: '#BDA57E' }
    ],
    sizes: ['50ml', '100ml'],
    hasCustomization: false,
    sku: 'AE-F07-AMB-100'
  }
];

export const STORIES = [
  {
    tag: 'THE ARCHITECT',
    title: 'Precision Over Excess',
    quote: 'We discard the ornamental. True luxury is structural. It is the weight of the drape, the texture of the grain, the silence of the line.',
    author: 'Atelier Director, AÉTHER'
  },
  {
    tag: 'CRAFTSMANSHIP',
    title: 'The Sabae Workshop',
    quote: 'In Sabae, titanium is manipulated not as a cold piece of construction, but as a warm extension of physical expression. Every curve takes 120 individual hand motions.',
    author: 'Master Artisan, Sabae Prefecture'
  }
];
