# next-sanity SanityLive Cache Components Repro

This is a reduced repro based on `sanity-io/template-nextjs-personal-website`.

Versions:

- `next`: `16.2.9`
- `next-sanity`: `13.1.0`
- `react` / `react-dom`: `19.2.7`

It demonstrates that rendering `<SanityLive>` from `defineLive({strict: true})` in a root layout with `cacheComponents: true` writes a client-rendering bailout marker into the prerendered production HTML:

```html
<template data-dgst="BAILOUT_TO_CLIENT_SIDE_RENDERING"></template>
```

## What changed from the template

- Kept `next.config.ts` with `cacheComponents: true`.
- Kept `sanity/lib/live.ts` using `defineLive({strict: true})`.
- Simplified `app/layout.tsx` to the canonical docs shape:
  - `await draftMode()`
  - `{children}`
  - `<SanityLive includeDrafts={isDraftMode} />`
  - `{isDraftMode && <VisualEditing />}`
- Replaced content-fetching pages with a static page so no real Sanity dataset is required.

## Run

```sh
npm install
cp .env.local.example .env.local
npm run build
npm run verify
```

The included `.env.local` in this local checkout uses dummy values. The repro does not fetch Sanity content; the dummy values only satisfy `next-sanity` client configuration.

## Expected Result

`npm run verify` should print:

```text
PASS HTML contains bailout marker
PASS HTML contains Sanity API preconnect
PASS RSC payload references SanityLive
PASS next-sanity client component uses next/dynamic ssr:false
```
