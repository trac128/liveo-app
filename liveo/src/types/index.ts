export type Role = 'customer' | 'seller' | 'creator' | 'admin';
export type GradientPair = readonly [string, string];

export interface Profile {
  id: string;
  name: string;
  handle: string;
  kind: 'creator' | 'brand' | 'seller';
  verified: boolean;
  followers: number;
  bio: string;
  tint: GradientPair;
}

export type CategoryId =
  | 'fashion' | 'sarees' | 'jewellery' | 'beauty'
  | 'electronics' | 'home' | 'handmade' | 'accessories';

export interface Category {
  id: CategoryId;
  label: string;
  icon: string; // Ionicons name
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  sellerId: string;
  /** Whole rupees. */
  price: number;
  salePrice?: number;
  rating: number;
  ratingCount: number;
  stock: number;
  tint: GradientPair;
  glyph: string;
  returnable: boolean;
}

export interface Livestream {
  id: string;
  hostId: string;
  title: string;
  status: 'live' | 'upcoming';
  viewers: number;
  /** For upcoming streams: minutes from "now" until start. */
  startsInMin?: number;
  productIds: string[];
  featuredProductId: string;
  tint: GradientPair;
  /** Seller whose catalogue is being sold (may differ from host for creator collaborations). */
  sponsoredBy?: string;
}

export interface ChatMessage {
  id: string;
  user: string;
  text: string;
}
