# Cinematic

A dark, cinematic movie-discovery app with warm amber accents, real movie posters, YouTube trailers, and a personal watchlist.

[Live website](https://deploython-movies.vercel.app/) · [IMDb Top 250](https://www.imdb.com/chart/top/) · [Copyright](COPYRIGHT.md)

![Cinematic desktop preview](design-previews/final-cinematic.png)

## Features

- **31 films:** the original six plus 25 acclaimed films selected from IMDb's Top 250.
- **Real movie posters** with lazy loading and a readable fallback if an external image is unavailable.
- **YouTube trailer links** on every poster and beneath every movie card; trailers open in a new tab.
- **Search, genre filters, and sorting** by curated order, rating, or release year.
- **Persistent watchlist** with cross-tab updates, malformed-data recovery, and an in-memory fallback when browser storage is blocked or full.
- **Dark amber design** with a Dune spotlight, responsive poster grid, subtle entrance animations, card hover effects, and animated filter changes.
- **Accessibility:** keyboard focus indicators, skip navigation, labelled controls, result announcements, and reduced-motion support.
- **Creator attribution** in the spotlight and footer, plus a copyright notice for the original site code and design.

## Run locally

Use Node.js 24 or later and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

To build and serve the static production export:

```sh
npm run build
npm start
```

The production preview binds to `127.0.0.1:3000`. Use the `PORT` environment variable to choose another port. The `out/` directory can be hosted on a static web host. The project uses Next.js's supported Webpack compiler to avoid a local Turbopack process failure encountered on Windows.

## Checks

```sh
npm run lint
npm test
npm run build
```

The test suite covers catalog integrity, stable watchlist IDs, corrupted saved data, storage failures, and change notifications.

To refresh poster metadata and verify remote poster/trailer availability (requires network access):

```sh
node scripts/verify-catalog.mjs
```

This updates `src/app/movies.json` poster URLs and writes `design-previews/catalog-verification.json`. Review the report's video titles and channels as well as HTTP statuses.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/page.tsx` | Movie discovery, filters, sorting, trailer links, and watchlist UI |
| `src/app/globals.css` | Dark amber design, responsive layouts, and motion styles |
| `src/app/movies.json` | Curated catalog with IMDb IDs, rating snapshots, poster URLs, and YouTube video IDs |
| `src/app/watchlist.ts` | Safe browser storage and cross-tab subscriptions |
| `scripts/serve-export.mjs` | Local production preview for the static export |
| `tests/` | Catalog and storage regression tests |
| `design-previews/` | Design concepts, screenshots, and verification report |

## Data and media

Ratings are a manually maintained snapshot, not a live IMDb feed. Each rating links to its film's IMDb page. Posters are referenced from IMDb's image CDN; the Dune backdrop is referenced from TMDB. Trailers are linked on YouTube. No API key is required to use the bundled catalog.

Movie artwork, titles, trailers, trademarks, and dependencies belong to their respective owners. Remote media and video availability may change.

## Validation and known limitations

The production build, TypeScript validation, ESLint, and four regression tests passed. Browser review covered desktop and 390px mobile layouts, search, filters, rating sort, saved-movie filtering, and persistence after reload. All 31 poster URLs and all 31 YouTube trailer metadata endpoints were available during verification on October 19, 2026.

Five high-severity npm audit entries remain in a development-only lint dependency chain originating in `braces`. The suggested automatic fix downgrades the Next.js lint configuration to an incompatible older major release; it has not been applied. Compatible dependency patches and the Next.js update were applied.

## Copyright

© 2026 [863344](https://github.com/863344). All rights reserved in the original site design and code, except where third-party licenses apply. See [COPYRIGHT.md](COPYRIGHT.md). Visible attribution identifies ownership but does not technically prevent copying.
