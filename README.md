# Solar Expert — 3D Animated React Website

A modern, mobile-first, bilingual (English / हिन्दी) one-page website built with **React (JavaScript)**, **Vite**, **Three.js**, and **GSAP** for **Solar Expert** (`9720928327` • All Uttar Pradesh & NCR).

## Quick Start

```bash
npm install
npm run dev
```

To build a production-ready static site (for Netlify, Vercel, GitHub Pages, Hostinger, etc.):

```bash
npm run build
```

Upload the generated `dist/` folder to your hosting provider.

---

## Where to Replace Images

All image slots are controlled in one file: **`src/data/media.js`**.
Drop your image files into **`public/images/`**, then update the paths:

1. **Before / After Slider (`MEDIA.slider`)**:
   - Currently uses `public/images/solar-clean-demo.jpg` with an aligned dust overlay on the left side (`isDemoVisual: true`).
   - Replace `afterImage` with a real clean solar panel photo from your site.
   - If you also have a matching dirty photo from the **same camera angle**, set `beforeImage: '/images/your-dirty-photo.jpg'`.
   - Set `isDemoVisual: false` so the demo notice badge switches to `"Before & After Comparison"`.

2. **Work Gallery (`MEDIA.gallery`)**:
   - All 4 before/after cards come pre-populated with realistic illustrative solar panel photos in `public/images/`.
   - Replace them with your own real site photos anytime by placing files in `public/images/` and updating `beforeImage` / `afterImage` paths in `src/data/media.js`.

3. **Why Us Section**:
   - Features an animated clean-energy orbit graphic instead of the static poster image, alongside the 3 core commitments (Safe Cleaning, On Time Service, Trusted Service).

---

## Where to Replace Text, Language Copy & Placeholders

All text (both English and Hindi) is in one file: **`src/data/content.js`**.

- **Brand info** (`BRAND`): Phone (`9720928327`), WhatsApp (`919720928327`), tagline, slogan, Hindi line, service area.
- **No fake claims**: Pricing, customer count, reviews, certifications, and working hours are intentionally left as clearly marked `[Placeholder]` entries in `src/data/content.js`. Update or remove them once verified:
  - `CONTENT.en.whyUs.placeholderBox` / `CONTENT.hi.whyUs.placeholderBox`
  - `CONTENT.en.booking.hoursNote` / `CONTENT.hi.booking.hoursNote`
- **SEO Title & Meta**: Edit `index.html`.

---

## Key Features Included

- **Hero 3D Scene (Three.js + GSAP ScrollTrigger)**: Rooftop monocrystalline solar array under a moving sun with subtle pointer parallax. Panels start dusty; scrolling drives a rotating 3D cleaning brush with water spray across the array, revealing glossy blue panels. Automatically uses a lighter 3D mode on weak phones and respects `prefers-reduced-motion` with a crisp CSS fallback.
- **Interactive Before / After Slider**: Mouse, touch, and keyboard-accessible comparison slider.
- **3D Tilt Cards**: Services (4 poster services) and Plant Types (Residential & Commercial) tilt in 3D on hover or tap.
- **Bilingual Toggle**: Switch between **English** and **हिन्दी** instantly across all sections, FAQ, booking form, and WhatsApp message templates.
- **WhatsApp Booking Form**: Validates inputs and opens WhatsApp (`https://wa.me/919720928327`) with all submitted details pre-filled.
- **Floating Quick Actions**: Persistent Call (`tel:+919720928327`) and WhatsApp buttons.
# Solar-Expert
