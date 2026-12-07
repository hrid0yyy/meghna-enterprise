# Meghna Enterprise

The website for Meghna Enterprise (মেঘনা এন্টারপ্রাইজ), glass and aluminium works at
Ga-2/1, Shahjadpur, Gulshan, Dhaka 1212.

Built with Next.js 15 (App Router), React 19 and TypeScript. One page: hero, what we make,
the work, a statement, visit and quote, close and footer.

## Run it

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm start         # serve the production build
npm run typecheck # tsc --noEmit
npm test          # phone number check (Node 22.18 or newer)
```

Set `NEXT_PUBLIC_SITE_URL` at deploy time (e.g. `https://meghnaenterprise.com`) so the
Open Graph image and canonical URLs resolve correctly.

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Fonts, metadata, the two typefaces (Instrument Sans, Anek Bangla) |
| `app/page.tsx` | The home page |
| `app/globals.css` | The whole design system: colour, type scale, grid, sections, motion |
| `app/icon.svg` | Favicon |
| `components/` | One file per section plus `content.ts` (all copy and contact details) |
| `public/img/` | Photographs, the share image, the cropped logo |
| `public/logo.svg` | The logo redrawn as vector (waiting for sign-off) |

All copy and contact details live in `components/content.ts`. Change a phone number, the
address or a service line there and it updates everywhere.

## What is real and what is not

Real, from the shop's card: the name in Bengali and English, the address and the landmark
(north side of Subasto Nazar Valley), the services the shop advertises, the email, and the
second phone number (01911 449705). The main number, 01911 360991, is not on the card; it was
confirmed separately. The map link is the shop's own share.google pin.

**Photographs are stand-ins.** There are no photographs of the Shahjadpur workshop on the
page yet; the five images are licensed Wikimedia Commons photographs of the same trade,
each listed in the footer credits:

- `photo-f197018742.jpg` — frosted glass sheets in a workshop (hero). Shixart1985, CC BY 2.0.
- `photo-f146616327.jpg` — a mitre saw cutting an aluminium profile. Hajjare, CC BY-SA 4.0.
- `photo-f197524639.jpg` — a fitter setting a glass panel into a frame. Shixart1985, CC BY 2.0.
- `photo-f30558375.jpg` — a frameless glass partition. MaarsLivingWalls, CC BY-SA 3.0.
- `photo-f61879170.jpg` — a dark glass facade. Mike Wilson, CC0.

Replace them with the shop's own photographs as soon as possible. The shot list: the
workshop from the door, a profile being cut, a frame being assembled, a finished window or
door in place, a glass partition or shopfront, and hands at work. Daylight, phone or 1x
lens, landscape and portrait. Keep the same filenames or update the `src` in the components.

**No prices and no opening hours** are shown, because the card does not give them. Add them
to `components/content.js` and the visit panel when the shop confirms.

**The quote form has no backend yet.** It opens the visitor's email app with the request
written out, addressed to the shop's Gmail. To use a form service (Formspree, Basin, a
serverless route), post the fields in `components/Visit.tsx` instead of the `mailto:`.

**The logo** is the vector file `public/logo.svg` (also `app/icon.svg` for the favicon),
shown in the nav. The cropped JPEG from the card stays
in `public/img/logo.png` for reference only.
