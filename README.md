# Gokarna Road Trip 2026

A responsive React + Vite + Tailwind CSS website for the December 24–28, 2026 road trip.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Deploy directly with GitHub Pages

This repository includes `.github/workflows/deploy.yml`.

1. Push the project to the `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Open the **Actions** tab and wait for **Deploy Gokarna Road Trip** to finish successfully.

The Vite base path is configured for this repository:
`/gokarna-road-trip-2026/`

Expected URL:
https://vinay404found-mark.github.io/gokarna-road-trip-2026/

## Notes

- The map embed is a regional OpenStreetMap preview; the Google Maps link opens the multi-stop route for navigation.
- Distances and driving durations are estimates, not live route guarantees.
- Checklist progress is stored in each browser's local storage and is not shared between devices.
- The Sunday return is very demanding. Treat Jog Falls as optional and never drive while fatigued.
