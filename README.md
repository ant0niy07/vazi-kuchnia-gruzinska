# VAZI Kuchnia Gruzińska

Production Vite website for VAZI Kuchnia Gruzińska in Warsaw, built around the original “Gorące serce Gruzji” visual concept.

## Stack and commands

React 19, strict TypeScript, Vite, Tailwind CSS, Motion, Radix UI, React Router, i18next, Lucide and Sonner. Run `npm ci`, `npm run dev`, `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build`. Vercel builds with `npm run build` and publishes `dist`; `vercel.json` provides SPA rewrites.

## Routes

Home: `/pl`, `/en`, `/ru`. Privacy: `/pl/privacy`, `/en/privacy`, `/ru/privacy`. Polish is the default. The local flag switcher updates the route, document language and saved preference without reloading.

## Source of truth and integrations

Verified business data lives in `src/config/business.ts`, delivery URLs in `src/data/delivery.ts`, and typed menu prices in `src/data/menu.ts`. Reservations are composed only in the browser. WhatsApp receives an encoded prefilled message. Instagram Direct opens after a copy attempt because Instagram does not support prefilled messages. A request is never described as confirmed.

## Media and temporary branding

The ten optimized local WebP assets are AI-generated demonstration imagery and are documented in `public/media/vazi/SOURCES.md`. Replace them with approved restaurant photography before final launch. The text identity, favicon and social styling are temporary original branding assets.

## Privacy and owner review

The public privacy copy accurately describes the browser-only message and transfer to external platforms. Before launch, the owner or legal adviser must confirm: legal entity/controller details, privacy wording, official logo, approved photography, current Google rating, opening hours, final menu and prices, and banquet details. No unverified values are published.

## Pre-launch checklist

- Confirm final business facts and menu prices.
- Replace demonstration media and temporary branding when approved.
- Review privacy wording and provide legal entity details.
- Confirm production domain and update canonical/sitemap origin if different.
- Verify connected Vercel deployment and all production routes.

Designed and developed by [@ant0niy07](https://instagram.com/ant0niy07).
