# DETOX MENS SALON — Official Website (Erode, Tamil Nadu)

A modern, responsive React + Tailwind CSS + Framer Motion website built for **DETOX MENS SALON**, Akilmedu 4th Street, Sait Colony, Erode – 638001, Tamil Nadu, India.

## Tech Stack
- **React 18** + **Vite 6**
- **Tailwind CSS 3** (custom light green & white luxury theme)
- **React Router v6** (5 dedicated pages: `/`, `/about`, `/gallery`, `/reviews`, `/book`)
- **Framer Motion** (smooth page transitions, animated active nav & gallery filter indicators)
- **Lucide React** (clean iconography)

## Key Pages
1. **Home (`/`)** — Split-screen hero, Welcome story, 6 Grooming Service cards, Why Choose Detox, Gallery preview, Google Reviews preview, Booking CTA.
2. **About Us (`/about`)** — Our Story, Our Vision, Our Mission, Why Choose Us, official uploaded logo display.
3. **Gallery (`/gallery`)** — Interactive category filtering (`All`, `Haircuts`, `Beard Styles`, `Hair Styling`, `Salon Interior`) and full-screen keyboard-navigable lightbox.
4. **Reviews (`/reviews`)** — Authentic Google Business Profile hub (no fabricated reviews or ratings), direct links to read & write Google reviews, ready for verified Google Places API hydration.
5. **Book a Slot (`/book`)** — Validated appointment request form (disables past dates, validates Indian 10-digit mobile numbers, quick time chips, live summary preview) integrated with **WhatsApp Click-to-Chat** (`wa.me/919865856161`).

## Updating Salon Details Before Going Live
Edit `src/data/salonData.js`:
- **Phone Number Check**: Primary booking/WhatsApp number is set to `9865856161` (`919865856161`) per the project brief. Your uploaded logo artwork also prints `63853 26161`. Confirm which number should be primary and update `contactNumber` / `whatsappNumber` in `src/data/salonData.js`.
- **Opening Hours**: Update `SALON_INFO.openingHours` once verified on your Google Business Profile.
- **Google Rating & Reviews**: Add verified review entries to `SALON_INFO.verifiedReviews` or wire up an authorized Google Places API backend.
- **Social Links**: Fill in verified Instagram/Facebook URLs in `SALON_INFO.socialLinks`.
- **Original Photos**: Replace temporary editorial placeholder files in `public/images/` with actual DETOX MENS SALON photos while keeping the filenames (or update paths in `src/data/salonData.js`).
- **SEO Domain**: Update `https://detoxmenssalon.in` in `index.html`, `public/robots.txt`, `public/sitemap.xml`, `src/data/seoData.js`, and `src/data/salonData.js` when deploying to your live domain.

## Commands
```bash
npm install
npm run dev
npm run build
npm run preview
```
