# Development progress

Last updated: 2026-12-07

## Phase 1 - Project foundation: CODE WRITTEN, NOT YET RUN ON A DEVICE

The build environment had no network access, so `npm install` could not run. The app has **not** been bundled or opened in Expo Go.

### Verified
- `npm test`: 7 unit tests pass (INR formatting, count formatting, countdowns, discount/cart maths).
- Pure modules (`src/lib`, `src/types`, `src/theme/tokens.ts`) typecheck under `strict`.
- All `.ts`/`.tsx` files parse with no syntax errors.

### NOT verified (do this first)
- Full `tsc` typecheck of the React Native screens (needs dependencies).
- That the app starts, renders and navigates on Android/iOS.
- `package.json` versions: most are `*` and must be aligned with `npx expo install --fix`.

### What is real in Phase 1
- Role-aware 5-tab navigation, light/dark theme, reusable components.
- Live-first home: Live now, creators, upcoming (reminders), trending, brands, recommended, recently viewed, categories.
- Explore: working text search + category filter over sample data.
- Wishlist, follow, remind-me, add-to-cart (stock-limited) as in-memory state (resets on reload).
- Live room UI: pinned product, product switcher, add to cart, chat composer, share.

### What is a preview / placeholder (clearly labelled in the UI)
- **No real video.** Live rooms show a gradient. Chat is local to the screen. Viewer counts are fake.
- Product, creator, brand and stream data are fictional (`src/data/sample.ts`). Avatars/thumbnails are generated.
- Seller/creator "dashboard" tiles are made-up numbers. "Go live" validates the form but cannot broadcast.
- Role switch on Profile is a demo control, not authentication.
- Cart, checkout, Buy now, notifications, report: show "arrives in Phase N" messages. Nothing is charged.
- Notification badge "2" is a placeholder.

## Remaining phases
2 Auth + roles + profiles (Supabase) / 3 Seller + products + inventory / 4 Creator + collaborations + commission config / 5 Live video + realtime chat + pinning / 6 Cart, checkout, Razorpay, orders / 7 Admin dashboard / 8 Testing + launch.

## How to continue
Run the app per README, report any errors, then ask for **Phase 2**. It will add the Supabase SQL migration (tables, constraints, indexes, RLS), seed data, and real sign-up/login. The full schema was deliberately deferred so it can be tested against a real Postgres instead of written blind.

## Open decisions for you (none block Phase 2)
- Final brand name (currently `Liveo`, set via `EXPO_PUBLIC_APP_NAME`).
- Agora vs 100ms for video (default plan: Agora, generous free tier).
- Production Android package / iOS bundle id (placeholder `com.yourcompany.liveo` in `app.json`).
