# Barakat Bukola Alli · Portfolio

**Live:** https://barakat-alli.vercel.app

Vite + vanilla JS, GSAP ScrollTrigger, Lenis, Three.js.

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # static site in dist/

## Deploying

The repo is connected to the Vercel project `barakat-alli`: every push to `main`
builds and goes live at https://barakat-alli.vercel.app automatically.

## Notes

- Content lives in `src/data.js` (all from her CV; no phone number anywhere).
- Project "films" are coded animations in `src/screens.js`.
- To use real screen recordings later, replace a Film canvas with a muted, looping <video>.
- Add `?rm` to the URL to preview the reduced-motion static version.
- `tools/` holds the one-off portrait cut-out and OG-image pages (dev only).
