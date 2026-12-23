# Gokarna Road Trip 2026

A premium, responsive React + Vite + Tailwind CSS trip-planner website for the Uppal → Hubballi → Yana → Vibhuthi Falls → Mirjan Fort → Gokarna → Honnavar → Apsarakonda → Murudeshwar → Jog Falls → Uppal road trip.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy and share

The project is a static frontend and can be deployed to Netlify, Vercel, or GitHub Pages.

### Netlify

1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select the repository.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy. Share the generated public URL with your group.

### Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy and share the URL.

## Features

- Premium dark, coastal-inspired responsive design.
- Four day itinerary with stop order, estimated distance and time.
- Open route and individual stops in Google Maps.
- OpenStreetMap embedded map preview.
- Preparation and packing checklist with browser-local persistence.

## Important notes

- The trip dates and itinerary are prefilled from the planning conversation.
- Distances and ETAs are approximate planning values and can change with road conditions, diversions, traffic and parking access.
- Google Maps multi-stop links may be limited by the browser / Google Maps waypoint handling. Use the individual stop links or enter the stops in the Google Maps app if it does not load the full route.
- The checklist uses `localStorage`; it is saved on one browser/device only. To sync progress across group members, add a backend such as Supabase or Firebase and authentication.
- The map embed is a regional overview, not a live turn-by-turn route line. Use the Google Maps link for navigation.
- Sunday is a very long driving day. Keep Jog Falls optional and do not drive while fatigued.
