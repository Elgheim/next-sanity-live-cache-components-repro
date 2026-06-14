# next-sanity SanityLive Cache Components Repro

Reduced reproduction for `sanity-io/next-sanity#2525`, based on `sanity-io/template-nextjs-personal-website`.

Versions:

- `next`: `16.2.9`
- `next-sanity`: `13.1.0`
- `react` / `react-dom`: `19.2.7`

The root layout follows the canonical docs shape:

```tsx
const {isEnabled: isDraftMode} = await draftMode()

return (
  <html lang="en">
    <body>
      {children}
      <SanityLive includeDrafts={isDraftMode} />
      {isDraftMode && <VisualEditing />}
    </body>
  </html>
)
```

With `cacheComponents: true`, the production HTML for `/` contains:

```html
<template data-dgst="BAILOUT_TO_CLIENT_SIDE_RENDERING"></template>
```

## Reproduce

```sh
npm install
cp .env.local.example .env.local
npm run build
npm run verify
```

Expected verification output:

```text
PASS HTML contains bailout marker
PASS HTML contains Sanity API preconnect
PASS RSC payload references SanityLive
PASS next-sanity client component uses next/dynamic ssr:false
```

The env values are dummy values. This repro does not fetch Sanity content; it only renders `<SanityLive>`.

This reduced case targets the underlying `BAILOUT_TO_CLIENT_SIDE_RENDERING` marker. It does not depend on Sanity data or a real dataset.
