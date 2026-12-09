# vBase website

The marketing website for vBase, ONECOMET's private cloud platform. Built with [Astro](https://astro.build). Every push to `main` syncs the built site into the `vbase-website` bucket on vBase, which hosts it as a static website at https://vbase.onecomet.co.nz (the bucket's Website tab in vStrata). The sync uses an S3 key that can write only to that bucket (repository secrets `VBASE_S3_ACCESS_KEY`, `VBASE_S3_SECRET_KEY`).

The pages come from the reviewed design canvas: Home, Features, Homelabs, Organisations, Pricing and Download, with a shared header and footer. Styles use the Unicron design system's tokens (`src/styles/unicron.css`).

## Run it

```bash
npm ci
npm run dev      # http://localhost:4321/vbase-website/
npm run build    # into dist/
```

On a CPU without AVX2 (the lab's Xeon E5-2609), Astro's native compiler crashes with "Illegal instruction". Build with its WebAssembly version instead (local only; not in package.json):

```bash
npm install --no-save --force @astrojs/compiler-binding-wasm32-wasi@<the binding's version>
mv node_modules/@astrojs/compiler-binding-linux-x64-gnu node_modules/.compiler-binding-native.disabled
NAPI_RS_FORCE_WASI=1 npm run build
```

## Rules

- Claim only what vBase does today; anything planned says **Coming**.
- Screenshots are real vStrata screens of the lab's demo tenant (Acme Outdoors). No customer names.
- The ONECOMET logo is never animated. No photo credits.
- Contact goes through https://onecomet.co.nz/contact; no email addresses on the site.

© ONE COMET Limited (trading as ONECOMET)
