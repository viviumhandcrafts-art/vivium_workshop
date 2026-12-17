# Vivium Pondicherry workshops

A responsive, single-page site for Vivium’s art and craft workshops in Pondicherry. Visitors can explore the sessions, compare ticket options, and try the reservation flow.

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

The project was verified with Node.js 24 and npm 11. The current demo runs without environment variables or a backend.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Build and preview the production site with these commands.

```sh
npm run build
npm run preview
```

The production build outputs static files to `dist/`. The project currently has no automated test script.

## Project layout

| Path | Contents |
| --- | --- |
| `src/App.jsx` | Page composition and shared ticket selection |
| `src/components/` | Page sections, booking UI, navigation, and FAQ |
| `src/data/workshopData.js` | Session details, ticket prices, FAQ copy, and navigation labels |
| `src/index.css` | Theme tokens and shared layout styles |
| `public/images/` | Artwork and logo assets used by the site |

## Demo placeholders

| Area | Current behavior |
| --- | --- |
| Reservations | The form validates entries, selects tickets, and calculates a total in the browser. Entries and booking progress reset on reload. There is no booking submission, persistent record, or seat hold. |
| Seat availability and Early Bird | Dates, prices, capacity messaging, and the Early Bird offer come from static page content. There is no live inventory, booking counter, or eligibility check. |
| UPI payment | The QR graphic is decorative and the copy button uses a demo UPI ID. There is no payment provider or transaction verification. |
| Confirmation and WhatsApp | Selecting **I’ve completed UPI payment** displays a local confirmation. No request is recorded and no WhatsApp message, receipt, arrival instructions, or venue pin is sent. |
| Refunds and transfers | The FAQ describes a refund window and ticket transfers. These are informational copy with no refund or transfer workflow in the site. |
| Product search | The search box accepts text. It has no product catalogue, search results, or search service. |
| Cart, sign-in, and storefront navigation | Cart, Sign in, and most category links lead to the reservation section. The **Shop categories** arrow has no dropdown. The **Workshops** link jumps to the session details. |
| Footer links and payment badges | Footer link columns point to the reservation section, and social icons point to the top of the page. Payment badges are decorative. |

The FAQ accordion, in-page reservation links, and ticket selection are interactive. The contact links open the visitor’s email or phone app. Verify the event date, venue, pricing, capacity, contact details, and policy copy before publishing.
