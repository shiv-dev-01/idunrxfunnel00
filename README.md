# IdunRx Sales Funnel

React + Vite + TypeScript checkout funnel for IdunRx GLP-1 weight-loss treatments. Full multi-step funnel with plans, shipping, Stripe payments, and order confirmation.

## Features

- Multi-step health questionnaire
- Plan selection (monthly, 3/6/12-month)
- Semaglutide and Tirzepatide product catalog
- Member pricing lookup for monthly plans
- Coupon code validation
- Shipping address form with Google Places autocomplete
- Stripe payment (card, Klarna, Amazon Pay)
- Order submission and thank-you page
- Legal pages (Terms, Privacy, CCPA, Telehealth Consent, Returns)

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 18 |
| Build tool | Vite 5 |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Routing | React Router v6 (`basename`: `/v1`) |
| HTTP | Axios |
| Payments | Stripe.js + React Stripe.js |
| Forms | React Hook Form + Zod |
| Data fetching | TanStack React Query |

## Prerequisites

- Node.js 18 or later
- npm

## Getting Started

```bash
git clone https://github.com/shiv-dev-01/idunrxfunnel00.git
cd idunrxfunnel00
npm install
npm run dev
```

The dev server runs at `http://localhost:8080` by default.

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run build:dev` | Development-mode build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run sync:staging` | Build and sync to staging bucket |

## Project Structure

```
src/
├── components/     # UI components (shadcn/ui, Stripe forms, layout)
├── context/        # CheckoutFlowContext (cart, pricing, order submit)
├── hooks/          # Custom React hooks
├── lib/            # Utilities, affiliate tracking
├── pages/          # Route pages (Questionnaire, Plans, Shipping, Payment, etc.)
├── App.tsx         # Router and providers
└── main.tsx        # App entry point
```

## API Configuration

Backend API base URL:

```
https://panel.whitelabelmd.com/nextvial
```

Key endpoints used by the app:

| Endpoint | Purpose |
|----------|---------|
| `/api/get_all_sema` | Fetch Semaglutide products |
| `/api/get_all_tirz` | Fetch Tirzepatide products |
| `/api/member_view` | Member pricing for monthly plan |
| `/wlmdbackend/api/check_coupons_v3` | Validate coupon codes |
| `/api/createOrder_test` | Submit order after payment |

Additional third-party services: Google Maps Places, Countries Now API, Stripe.

Optional env var `VITE_PRODUCT_SERVER_API` is used on the thank-you page for payment status lookup.

## Production Build

```bash
npm run build
```

Deploy the contents of the `dist/` folder to your static host. The app is configured with `base: "/v1/"` in `vite.config.ts`.

## Environment Variables

Create a `.env` file locally (never commit it):

| Variable | Description |
|----------|-------------|
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |
| `VITE_PRODUCT_SERVER_API` | Optional payment status API base |
