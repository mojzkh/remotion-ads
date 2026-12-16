# Remotion Ads — Forerunner T1248NV

A 15-second vertical (1080×1920, 30fps) product-ad composition built with **Remotion 4**.

## Composition

- ID: `HarmonicaAd`
- Duration: 450 frames / 15 seconds
- Scenes: cinematic product reveal, feature/detail scene, price and shop URL end card
- Product: Forerunner T1248NV Chromatic Harmonica
- Price card: ۱۱۸٬۵۰۰٬۰۰۰ ریال
- Store: https://gh-shop.ir

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run studio
```

## Render

```bash
npx remotion render src/index.ts HarmonicaAd out/harmonica-ad.mp4
```

## GitHub Actions

The workflow at `.github/workflows/render-video.yml` renders on pushes to `main` and can also be started manually from the Actions tab. The MP4 is uploaded as an artifact for 7 days.

## Important production note

The current composition uses a custom animated harmonica illustration as a visual placeholder. Replace it with the real product photograph before publishing, so the ad depicts the exact instrument accurately. The workflow renders using the Remotion engine; this repository does not yet include a rendered MP4 or a hosted, persistent Remotion Studio session.
