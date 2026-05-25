export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  details: string[];
  fabrication: string;
  colors: ProductColor[];
  sizes: string[];
  hasCustomization: boolean;
  sku: string;
  rating?: number;
}

export interface CartItem {
  product: Product;
  selectedColor: ProductColor;
  selectedSize: string;
  quantity: number;
  customization?: {
    monogram: string;
    hardware: string;
    material: string;
  };
}

export interface CustomizationOption {
  id: string;
  name: string;
  priceModifier: number;
  hex?: string;
  previewClass?: string;
}

export interface CustomizerState {
  itemType: 'bag' | 'eyewear' | 'trench';
  material: string;
  hardware: string;
  monogram: string;
  lensColor?: string;
  fittings?: string;
}
