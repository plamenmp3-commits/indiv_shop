export type ItemType = 'tshirt' | 'hoodie' | 'shopper' | 'mug' | 'backpack';

export interface ItemConfig {
  id: ItemType;
  name: string;
  imageUrl: string;
  imageUrlBack?: string;
  price: number;
  extraPrintPrice?: number;
}

export interface PrintConfig {
  id: string;
  url: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  designStyle?: string;
}
