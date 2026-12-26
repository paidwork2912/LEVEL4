# Bajirao Patil Nagari Sahakari Pat-Sanstha Website

## Run locally

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Create a production build with:

```sh
npm run build
```

The generated site is written to `dist/`. It is intentionally excluded from
Git; GitHub should contain the source files and build it when needed.

## Google Maps

If you configure a Google Maps key, copy `.env.example` to `.env.local` and set
`VITE_GOOGLE_MAPS_API_KEY` there. Restrict the key to the required API and
website origins. Local environment files are excluded from Git.

## Architecture

The app uses React Router for URLs and feature folders for page code. Shared
shell components live in `src/components`; feature-specific data and UI live
under `src/features/<feature>`. `src/config/env.js` is the only place that
reads public Vite settings. Use `src/services/api/client.js` for future HTTP
requests so headers, response parsing, and API errors stay consistent.

React Context currently owns app-wide language state. Keep short-lived view
state (filters, open panels, calculator inputs) inside the feature that uses
it; promote state to a provider only when multiple routes need to share it.
See [`docs/architecture.md`](docs/architecture.md) for implementation
conventions.
# bajiraopatil-patsantha
# level2
# LEVEL3
# LEVEL4
