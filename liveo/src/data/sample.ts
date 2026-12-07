/**
 * SAMPLE DATA - fictional, for development only. Replaced by Supabase queries in Phase 2/3.
 * Names, brands and numbers are invented. Thumbnails are generated gradients, not real video.
 */
import type { Category, ChatMessage, Livestream, Product, Profile } from '@/types';

export const categories: Category[] = [
  { id: 'fashion', label: 'Fashion', icon: 'shirt-outline' },
  { id: 'sarees', label: 'Sarees & Ethnic', icon: 'flower-outline' },
  { id: 'jewellery', label: 'Jewellery', icon: 'diamond-outline' },
  { id: 'beauty', label: 'Beauty', icon: 'sparkles-outline' },
  { id: 'electronics', label: 'Electronics', icon: 'headset-outline' },
  { id: 'home', label: 'Home & Lifestyle', icon: 'home-outline' },
  { id: 'handmade', label: 'Handmade', icon: 'color-palette-outline' },
  { id: 'accessories', label: 'Accessories', icon: 'bag-handle-outline' },
];

export const profiles: Profile[] = [
  { id: 'p1', name: 'Meera Kapoor', handle: 'meerawears', kind: 'creator', verified: true, followers: 182400, bio: 'Saree styling & festive edits', tint: ['#D6176B', '#F28C28'] },
  { id: 'p2', name: 'Kanchi Weaves', handle: 'kanchiweaves', kind: 'brand', verified: true, followers: 64200, bio: 'Handloom silks from Tamil Nadu', tint: ['#7B2FF7', '#D6176B'] },
  { id: 'p3', name: 'Arjun Mehta', handle: 'arjuntech', kind: 'creator', verified: true, followers: 241000, bio: 'Honest gadget demos', tint: ['#0F9BD7', '#2B50D8'] },
  { id: 'p4', name: 'Glow Ritual', handle: 'glowritual', kind: 'brand', verified: true, followers: 98700, bio: 'Clean skincare, made in India', tint: ['#12A37F', '#B7E36B'] },
  { id: 'p5', name: 'Rani Jewels', handle: 'ranijewels', kind: 'seller', verified: false, followers: 12800, bio: 'Oxidised & temple jewellery', tint: ['#C98A00', '#F2C94C'] },
  { id: 'p6', name: 'Clay & Co', handle: 'clayandco', kind: 'seller', verified: true, followers: 21500, bio: 'Handmade ceramics, Jaipur', tint: ['#B5542D', '#E6A57A'] },
];

export const products: Product[] = [
  { id: 'pr1', name: 'Kanjivaram Silk Saree - Peacock', category: 'sarees', sellerId: 'p2', price: 8999, salePrice: 6999, rating: 4.8, ratingCount: 312, stock: 14, tint: ['#7B2FF7', '#D6176B'], glyph: '🥻', returnable: true },
  { id: 'pr2', name: 'Cotton Mulmul Dupatta Set', category: 'sarees', sellerId: 'p2', price: 1499, salePrice: 1199, rating: 4.5, ratingCount: 148, stock: 40, tint: ['#F28C28', '#F2C94C'], glyph: '🧣', returnable: true },
  { id: 'pr3', name: 'Noise-Cancelling Earbuds Pro', category: 'electronics', sellerId: 'p3', price: 4999, salePrice: 3299, rating: 4.4, ratingCount: 2210, stock: 85, tint: ['#0F9BD7', '#2B50D8'], glyph: '🎧', returnable: true },
  { id: 'pr4', name: 'Vitamin C Glow Serum 30ml', category: 'beauty', sellerId: 'p4', price: 899, salePrice: 649, rating: 4.6, ratingCount: 1904, stock: 220, tint: ['#12A37F', '#B7E36B'], glyph: '🧴', returnable: false },
  { id: 'pr5', name: 'Temple Jhumka Earrings', category: 'jewellery', sellerId: 'p5', price: 1299, rating: 4.3, ratingCount: 87, stock: 25, tint: ['#C98A00', '#F2C94C'], glyph: '💎', returnable: true },
  { id: 'pr6', name: 'Hand-Thrown Ceramic Mug Set (4)', category: 'handmade', sellerId: 'p6', price: 1799, salePrice: 1499, rating: 4.9, ratingCount: 56, stock: 9, tint: ['#B5542D', '#E6A57A'], glyph: '☕', returnable: true },
  { id: 'pr7', name: 'Smart Fitness Band 2', category: 'electronics', sellerId: 'p3', price: 2499, salePrice: 1799, rating: 4.2, ratingCount: 960, stock: 130, tint: ['#2B50D8', '#7B2FF7'], glyph: '⌚', returnable: true },
  { id: 'pr8', name: 'Linen Co-ord Set - Sage', category: 'fashion', sellerId: 'p1', price: 2799, salePrice: 2199, rating: 4.4, ratingCount: 203, stock: 32, tint: ['#6FA287', '#B7E36B'], glyph: '👗', returnable: true },
  { id: 'pr9', name: 'Hydrating Lip & Cheek Tint', category: 'beauty', sellerId: 'p4', price: 549, rating: 4.7, ratingCount: 744, stock: 310, tint: ['#F0264F', '#F28C28'], glyph: '💄', returnable: false },
  { id: 'pr10', name: 'Jute Tote - Block Print', category: 'accessories', sellerId: 'p6', price: 799, salePrice: 599, rating: 4.1, ratingCount: 61, stock: 0, tint: ['#8A6A3D', '#D9B77E'], glyph: '👜', returnable: true },
];

export const livestreams: Livestream[] = [
  { id: 'l1', hostId: 'p1', title: 'Festive saree edit - drape 5 ways', status: 'live', viewers: 3420, productIds: ['pr1', 'pr2', 'pr8'], featuredProductId: 'pr1', tint: ['#D6176B', '#F28C28'], sponsoredBy: 'p2' },
  { id: 'l2', hostId: 'p3', title: 'Earbuds under ₹4000: tested live', status: 'live', viewers: 8915, productIds: ['pr3', 'pr7'], featuredProductId: 'pr3', tint: ['#0F9BD7', '#2B50D8'] },
  { id: 'l3', hostId: 'p4', title: 'Skincare routine for Indian summers', status: 'live', viewers: 1287, productIds: ['pr4', 'pr9'], featuredProductId: 'pr4', tint: ['#12A37F', '#B7E36B'] },
  { id: 'l4', hostId: 'p6', title: 'From clay to cup - studio tour', status: 'live', viewers: 642, productIds: ['pr6', 'pr10'], featuredProductId: 'pr6', tint: ['#B5542D', '#E6A57A'] },
  { id: 'l5', hostId: 'p5', title: 'Temple jewellery under ₹2000', status: 'upcoming', viewers: 0, startsInMin: 35, productIds: ['pr5'], featuredProductId: 'pr5', tint: ['#C98A00', '#F2C94C'] },
  { id: 'l6', hostId: 'p2', title: 'New Kanjivaram arrivals with Meera', status: 'upcoming', viewers: 0, startsInMin: 150, productIds: ['pr1', 'pr2'], featuredProductId: 'pr1', tint: ['#7B2FF7', '#D6176B'], sponsoredBy: 'p2' },
  { id: 'l7', hostId: 'p3', title: 'Smartwatch showdown', status: 'upcoming', viewers: 0, startsInMin: 1500, productIds: ['pr7'], featuredProductId: 'pr7', tint: ['#2B50D8', '#7B2FF7'] },
];

export const sampleChat: ChatMessage[] = [
  { id: 'c1', user: 'priya_s', text: 'Is this pure silk?' },
  { id: 'c2', user: 'rohit.k', text: 'Love the colour 😍' },
  { id: 'c3', user: 'anjali', text: 'Do you ship to Pune?' },
  { id: 'c4', user: 'sneha_m', text: 'Size guide please' },
  { id: 'c5', user: 'vikram', text: 'Just ordered one!' },
];

export const recentlyViewedIds = ['pr3', 'pr6', 'pr4', 'pr8'];

export const getProfile = (id: string) => profiles.find((p) => p.id === id);
export const getProduct = (id: string) => products.find((p) => p.id === id);
export const getLivestream = (id: string) => livestreams.find((l) => l.id === id);
