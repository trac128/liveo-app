# Liveo (working title) - live-first social commerce for India

React Native + Expo + TypeScript app. Customers discover and buy products by watching sellers, brands and creators go live. Fixed-price shopping only (no auctions).

**Current status: Phase 1 (foundation + live-first UI on sample data).** See `DEVELOPMENT_PROGRESS.md` for exactly what is real and what is a preview.

## Run it on your Android phone (about 10 minutes)

1. Install **Node.js 20.19+ or 22** from nodejs.org on your computer.
2. Install **Expo Go** from the Google Play Store on your phone.
3. Copy this `liveo` folder to your computer, open a terminal inside it, then run:
   ```bash
   npm install
   npx expo install --fix     # aligns every package to the Expo SDK version (important, see note)
   cp .env.example .env       # optional in Phase 1
   npx expo start
   ```
4. A QR code appears. Open **Expo Go** on the phone and scan it. Phone and computer must be on the **same Wi-Fi**. If it won't connect, run `npx expo start --tunnel`.

**Version note:** `package.json` lists most packages as `*` on purpose. They were written without being able to install packages, so exact versions could not be verified. `npx expo install --fix` replaces them with the versions that match your Expo SDK. If Expo Go says the project's SDK is incompatible, run `npx expo install expo@latest` and then `npx expo install --fix`, and fix any errors it reports.

## Checks

```bash
npm test          # unit tests for pricing and formatting (no install needed beyond Node 22)
npm run typecheck # full TypeScript check (needs npm install first)
```

## Project structure

```
app/                     Expo Router screens (file-based navigation)
  _layout.tsx            providers + root stack
  (tabs)/                Home, Explore, Live/Go Live, Wishlist/Dashboard/Earnings, Profile
  live/[id].tsx          live room (PREVIEW mode, no real video yet)
src/
  config/                env-driven config (app name, provider keys - public values only)
  theme/                 light/dark palettes, spacing, ThemeProvider
  components/            Avatar, LiveCard, ProductCard, LiveBadge, ui.tsx (chips, banners, buttons)
  data/sample.ts         fictional seed data (replaced by Supabase in Phase 2/3)
  state/AppState.tsx     in-memory role, cart, wishlist, follows (Phase 1 only)
  lib/                   pricing + formatting logic, with tests
  types/                 shared TypeScript types
docs/CREDENTIALS_NEEDED.md   accounts and keys you must obtain, and where to put them
```

## Architecture (planned)

- **App:** Expo / React Native / TypeScript, Expo Router.
- **Backend:** Supabase (Postgres, Auth, Storage, Realtime, Row Level Security). Privileged work (payments, webhooks, payouts, moderation) runs in Supabase Edge Functions with secrets stored server-side; the app only ever holds the anon key.
- **Live video:** managed provider (Agora or 100ms) behind a `VideoProvider` interface; tokens minted by an Edge Function.
- **Payments:** Razorpay in test mode; orders are marked paid only from a verified webhook, never from the client.
- **Delivery:** modular provider interface so Shiprocket etc. can be plugged in.
- **Admin:** separate secured web dashboard (Phase 7).

## Compliance

Nothing here is legally reviewed. Seller KYC, GST/TCS handling, consumer-protection and e-commerce rules, DPDP Act privacy obligations, RBI payment rules and creator/influencer disclosure rules all need review by a qualified professional before launch.
