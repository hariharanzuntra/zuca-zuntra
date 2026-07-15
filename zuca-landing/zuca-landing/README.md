# Zuca Landing Page

Pixel-matched React + Tailwind rebuild of the Zuca landing page screenshots
(navbar/hero, three ways to book, why choose Zuca, how it works + beauty
moment, download CTA + testimonials, footer CTA + footer).

## Setup

```bash
npm install
npm run dev
```

## Assets

The screenshots include photography (hero woman on phone, "why choose"
portrait, four beauty-moment thumbnails, download-CTA portrait) that isn't
recoverable as clean source images from a flattened PNG. Placeholder paths
are wired up in the components under `src/assets/`:

- `hero-woman.png`
- `why-choose-woman.png`
- `instant-booking.png`
- `planned-self-care.png`
- `find-salons.png`
- `verified-professionals.png`
- `download-cta-woman.png`

Export the originals from your Figma file (right-click each image layer →
Export) and drop them into `src/assets/` with these exact names, or swap the
`src` in each component for your own asset pipeline / CDN URLs.

## Structure

```
src/
  components/
    Navbar.jsx
    Hero.jsx
    BookingMethods.jsx
    WhyChoose.jsx
    HowItWorks.jsx
    Testimonials.jsx   (also contains the Download App CTA banner)
    FooterCTA.jsx
    Footer.jsx
  assets/
  App.jsx
  main.jsx
  index.css
```

## Notes on fidelity

- Colors, spacing, and typography were read directly off the screenshots
  (Inter, blue-600-ish accent `#2563EB`, rounded-3xl cards, pill buttons).
- Icons are from `lucide-react`; a couple (phone-frame chrome, quote glyphs)
  are hand-built with divs/SVG since no exact Lucide equivalent exists.
- Phone mockups in "Three Ways to Book" are recreated with CSS rather than
  screenshots, since the source phone photo isn't separable from its screen
  content in a flattened image.
- Double-check exact hex values, pixel spacing, and font metrics against
  your Figma file once real assets are in — this was matched visually from
  PNG exports, not from Figma's own values.
