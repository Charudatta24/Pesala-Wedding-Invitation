# How to Update Images & Deploy to Vercel

Everything is pre-configured so you can drop in your real couple photos, customize names/dates/venues, and deploy directly to Vercel.

## 1. Replacing Placeholder Photos Later

All images live in `assets/photos/` and are mapped in [`invite-config.js`](invite-config.js):

| Slot | Current Placeholder | Where It Appears | Recommended Format |
| :--- | :--- | :--- | :--- |
| Sacred Deity Background | `assets/photos/venkateswara-padmavathi.svg` | Fixed low-opacity background across the invitation | `.jpg` / `.png` / `.svg` (portrait, opacity configurable in `invite-config.js`) |
| Hero Backdrop | `assets/photos/hero-backdrop.svg` | Blurred background inside Hero Arch | `.jpg` / `.webp` (portrait, ~800×1200) |
| Muhurtham Card | `assets/photos/event-muhurtham.svg` | Festivities 3D Carousel | `.jpg` / `.webp` (portrait, ~600×800) |
| Mehendi Card | `assets/photos/event-mehendi.svg` | Festivities 3D Carousel | `.jpg` / `.webp` (portrait, ~600×800) |
| Haldi Card | `assets/photos/event-haldi.svg` | Festivities 3D Carousel | `.jpg` / `.webp` (portrait, ~600×800) |
| Sangeet Card | `assets/photos/event-sangeet.svg` | Festivities 3D Carousel | `.jpg` / `.webp` (portrait, ~600×800) |
| Story Photos 1–7 | `assets/photos/story-1.svg` … `story-7.svg` | Our Story 3D Polaroid Carousel & Lightbox | `.jpg` / `.webp` (portrait, ~600×720) |
| WhatsApp / Social Preview | `assets/og-cover.png` | WhatsApp & social link preview card | `.png` / `.jpg` (1200×630) |

### Steps to Update
1. Put your new photos inside `assets/photos/` (for example, `photo1.jpg` … `photo7.jpg` and `hero.jpg`).
2. Open `invite-config.js` and update the matching paths (e.g., `"assets/photos/photo1.jpg"`), plus parents' names, wedding date/time, venue address, and Google Maps link.
3. Optional: Drop an MP3 song at `assets/audio/wedding-song.mp3` and set `audio.customTrackUrl: "assets/audio/wedding-song.mp3"` in `invite-config.js`.
4. Optional: Add your WhatsApp number (e.g., `"919876543210"`) to `rsvp.whatsappNumber` or a Formspree/Google Apps Script URL to `rsvp.webhookUrl`.

## 2. Deploying to Vercel

This project has zero build steps (`index.html` + static assets + `vercel.json` cache & security headers):

- **Option A (Vercel Dashboard / GitHub)**: Push this folder to a GitHub repo and import it in Vercel with **Framework Preset: Other** and **Output Directory: `.`**.
- **Option B (Vercel CLI)**:
  ```bash
  npx vercel --prod
  ```
