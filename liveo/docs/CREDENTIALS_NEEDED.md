# Accounts and credentials you will need

Nothing is needed to preview Phase 1. Never commit `.env`. Only `EXPO_PUBLIC_*` values go in the app; **secrets go in Supabase Edge Function secrets**, never in app code.

| Needed from | Phase | Where to get it | Where it goes |
|---|---|---|---|
| Supabase project | 2 | supabase.com > New project > Project Settings > API | `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` in `.env`. The **service_role key must never go in the app.** |
| Agora (or 100ms) | 5 | console.agora.io > Project Management > create project (enable App Certificate) | App ID in `EXPO_PUBLIC_AGORA_APP_ID`; **App Certificate** only as an Edge Function secret (used to mint tokens) |
| Razorpay | 6 | dashboard.razorpay.com > Test Mode > Account & Settings > API Keys; Webhooks for the webhook secret | Key ID in `EXPO_PUBLIC_RAZORPAY_KEY_ID`; **Key Secret and webhook secret** as Edge Function secrets only |
| Shiprocket (optional) | 6+ | app.shiprocket.in API user | Edge Function secrets |
| Expo account | 8 | expo.dev (free) | for EAS builds |
| Google Play / Apple developer accounts | 8 | play.google.com/console, developer.apple.com | store publishing |

Razorpay live mode and seller payouts need business KYC and legal/compliance review. Use test mode until that is done.
