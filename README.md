# Vivium Pondicherry workshops

A responsive site for Vivium’s art and craft workshops in Pondicherry. Visitors can explore the sessions, compare ticket options, and send a booking on WhatsApp.

## Tech stack

| Technology | Role |
| --- | --- |
| React 19 and JavaScript (JSX) | Page components and client-side state |
| Vite 6 | Development server, production build, and local preview |
| Tailwind CSS 4 | Utility classes and theme tokens |
| Lucide React | Interface icons |
| Instrument Serif and Work Sans | Display and body fonts served by Google Fonts |
| npm | Dependency management with `package-lock.json` |

## Run locally

The project was verified with Node.js 24 and npm 11. The site runs without environment variables, in WhatsApp booking mode.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Build and preview the production site with these commands.

```sh
npm run build
npm run preview
```

The production build outputs static files to `dist/`.

## Project layout

| Path | Contents |
| --- | --- |
| `src/App.jsx` | Page composition and shared ticket selection |
| `src/components/` | Page sections, booking UI, navigation, and FAQ |
| `src/data/workshopData.js` | Session details, ticket prices, FAQ copy, and navigation labels |
| `src/index.css` | Theme tokens and shared layout styles |
| `api/` | Vercel functions for Razorpay orders and payment verification |
| `public/images/` | Artwork and logo assets used by the site |

## Current behavior

| Area | Behavior |
| --- | --- |
| Reservations | The form validates entries and shows a total. With Razorpay keys set, the visitor pays online. Without them, the booking opens as a WhatsApp message. |
| Payments | `api/create-order.js` prices the booking and creates the Razorpay order. `api/verify-payment.js` checks the payment signature. Booking details are saved only in the Razorpay order notes. |
| Seat availability and Early Bird | Static page content. There is no live inventory or booking counter. |
| Policy pages | Static HTML at the project root: `about`, `contact`, `pricing`, `terms`, `privacy`, `refunds`. Prices in `pricing.html` must match `src/data/workshopData.js`. |

## Razorpay on Vercel

1. Add `VITE_RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` to the Vercel project (see `.env.example`). Use test keys first.
2. Redeploy. The key ID is built into the page, so a change needs a new deployment.
3. Make a test payment and check it in the Razorpay Dashboard, then switch both values to live keys.

To test payments locally, put test keys in `.env.local` and run `npm run dev`, which also serves `/api`. Run `npm test` for the payment and price checks.
