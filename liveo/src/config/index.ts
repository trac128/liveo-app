/** Centralised, env-driven configuration. Only public (EXPO_PUBLIC_*) values belong here. */
const env = process.env;

export const config = {
  appName: env.EXPO_PUBLIC_APP_NAME || 'Liveo',
  locale: 'en-IN',
  currency: 'INR',
  supabase: {
    url: env.EXPO_PUBLIC_SUPABASE_URL || '',
    anonKey: env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '',
  },
  video: {
    provider: (env.EXPO_PUBLIC_VIDEO_PROVIDER || 'none') as 'none' | 'agora' | '100ms',
    agoraAppId: env.EXPO_PUBLIC_AGORA_APP_ID || '',
  },
  razorpay: { keyId: env.EXPO_PUBLIC_RAZORPAY_KEY_ID || '' },
};

export const isSupabaseConfigured = Boolean(config.supabase.url && config.supabase.anonKey);
/** True only when a provider is chosen AND its credentials exist. Phase 1 never reaches true: no SDK is wired yet. */
export const isVideoConfigured = false as boolean;
