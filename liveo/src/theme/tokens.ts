export interface Palette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  onPrimary: string;
  accent: string;
  live: string;
  success: string;
  danger: string;
  overlay: string;
}

export const lightPalette: Palette = {
  bg: '#FAF7F2',
  surface: '#FFFFFF',
  surfaceAlt: '#F2EDE5',
  text: '#1A1523',
  textMuted: '#6B6478',
  border: '#E9E2D8',
  primary: '#D6176B',
  onPrimary: '#FFFFFF',
  accent: '#F28C28',
  live: '#F0264F',
  success: '#12805C',
  danger: '#C62828',
  overlay: 'rgba(15,11,20,0.55)',
};

export const darkPalette: Palette = {
  bg: '#0F0B14',
  surface: '#1A1523',
  surfaceAlt: '#262031',
  text: '#F6F2FA',
  textMuted: '#A39BB0',
  border: '#2E2739',
  primary: '#FF4D9D',
  onPrimary: '#17101F',
  accent: '#FFA94D',
  live: '#FF4766',
  success: '#3DD6A0',
  danger: '#FF6B6B',
  overlay: 'rgba(0,0,0,0.6)',
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 8, md: 14, lg: 20, pill: 999 } as const;
export const font = { xs: 11, sm: 13, md: 15, lg: 18, xl: 24, xxl: 30 } as const;
