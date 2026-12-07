# Finora (ফিনোরা) – Early Access Landing Page

Next.js 14 (App Router, TypeScript) + Ant Design 5 + Tailwind CSS 3.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Landing page
- The page defaults to Bangla. Edit the Bangla and English copy in `components/translations.ts`.
- The promotional video is served in-page from `utility/finora_promo.mp4` through `/api/promo-video`. The route supports byte-range requests so visitors can seek without downloading the whole video first.
- The early-access form captures name, business name, category, Bangladesh phone number, and primary pain point.
- The early-access form posts to `/api/submit`, which validates the form and forwards it to Google Apps Script. Set the server-side `GOOGLE_SCRIPT_URL` environment variable locally and in Cloudflare Pages; do not expose it with a `NEXT_PUBLIC_` prefix.
- Deploy on Cloudflare Pages with `npm run pages:build` as the build command and `.vercel/output/static` as the build output directory.
- Validation events are centralized in `lib/analytics.ts`. They are dispatched as the `finora:analytics` browser event and forwarded to `gtag` / `fbq` when either integration is present. Events include page/session starts, language switches, video play/completion, lead form start/submission, video errors, and WhatsApp clicks.
- WhatsApp community and helpline URLs are configured near the top of `components/Landing.tsx`.
 asdfd