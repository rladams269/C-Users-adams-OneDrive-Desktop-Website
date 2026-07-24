# ProcessIQ Consulting — Marketing Website

A modern, award-style single-page marketing site for a food & produce
manufacturing consultancy that implements AI and automation. Built with
**Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion**.

> **Placeholder content:** The copy, stats, testimonials, and contact details
> are still placeholders. See [Customizing content](#customizing-content) to
> swap in the real details.

---

## Quick start

```bash
npm install
npm run dev
```

Then open **http://localhost:3000**.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

> **Node:** Requires Node.js 18.18+ (Node 20+ recommended). If `node`/`npm`
> aren't on your PATH, they may be installed at `C:\Program Files\nodejs\`.

---

## Deploying to Vercel

Zero config. Push the repo to GitHub and import it at
[vercel.com/new](https://vercel.com/new), or run `npx vercel`. No environment
variables are required for the site to render.

---

## Project structure

```
.
├── app/
│   ├── api/contact/route.ts   # POST handler for the contact form (logs + 200)
│   ├── globals.css            # Tailwind layers, brand CSS vars, cursor, motion rules
│   ├── icon.svg               # Favicon (blue→green gradient mark)
│   ├── layout.tsx             # Root layout: Poppins font, SEO + Open Graph metadata
│   ├── opengraph-image.tsx    # Dynamically generated 1200×630 OG image (next/og)
│   └── page.tsx               # Assembles all sections in order
├── components/
│   ├── Nav.tsx                # Sticky nav, shrinks on scroll, mobile menu
│   ├── Hero.tsx               # Oversized headline, CTAs, animated gradient blobs + grid
│   ├── Marquee.tsx            # Infinite client-type marquee (pauses on hover)
│   ├── Services.tsx           # Service cards (data from lib/site.ts)
│   ├── Process.tsx            # Numbered 4-step timeline
│   ├── Results.tsx            # Animated stat counters in an awards-badge layout
│   ├── About.tsx              # Founder bio + photo placeholder + credibility bullets
│   ├── Testimonials.tsx       # Quote cards
│   ├── CTABand.tsx            # Full-width blue→green gradient CTA
│   ├── Contact.tsx            # Validated contact form with success state
│   ├── Footer.tsx             # Nav, contact, social placeholders, copyright
│   ├── Counter.tsx            # Count-up-on-view number animation
│   ├── Reveal.tsx             # Scroll-reveal wrapper (fade + lift)
│   ├── ScrollProgress.tsx     # Top scroll-progress bar
│   ├── CustomCursor.tsx       # Optional custom cursor (fine-pointer only)
│   ├── SectionHeading.tsx     # Shared eyebrow + heading block
│   └── Logo.tsx               # Inline SVG logo mark
├── lib/
│   └── site.ts                # ⭐ ALL copy & content: name, contact, services, stats…
├── public/
│   └── founder.svg            # Founder photo placeholder
├── tailwind.config.ts         # ⭐ Brand color tokens, fonts, animations
└── next.config.mjs
```

---

## Customizing content

**Almost everything lives in [`lib/site.ts`](lib/site.ts).** Open it and edit:

| What | Where in `lib/site.ts` |
| --- | --- |
| Company name, tagline, description | `site.name`, `site.tagline`, `site.description` |
| Email, phone, location | `site.email`, `site.phone`, `site.location` (set `""` to hide phone/location) |
| "Book a Call" link | `site.bookingUrl` (e.g. a Calendly/Cal.com URL, or `"#contact"`) |
| Trust line | `site.trustLine` |
| Social links | `site.social` |
| Nav links | `navLinks` |
| Marquee labels | `marqueeItems` |
| Services (icon/title/description) | `services` |
| Process steps | `processSteps` |
| Stats / counters | `stats` |
| About bullets | `aboutBullets` |
| Testimonials | `testimonials` |

Longer prose (the About paragraphs and the Hero headline) is inline in
[`components/About.tsx`](components/About.tsx) and
[`components/Hero.tsx`](components/Hero.tsx).

Icons come from [lucide-react](https://lucide.dev/icons) — import any icon and
reference it in the `services`/`processSteps` arrays.

### Replacing the founder photo

Swap `public/founder.svg` for a real image (e.g. `founder.jpg`), then update the
`src` in [`components/About.tsx`](components/About.tsx). For raster images, drop
the `unoptimized` prop so `next/image` optimizes them.

---

## Customizing the brand (colors, fonts)

Colors are defined in **two mirrored places** — edit both to keep them in sync:

1. **[`tailwind.config.ts`](tailwind.config.ts)** → `theme.extend.colors.brand`
   (used by utility classes like `text-brand-accent`, `bg-brand-green`).
2. **[`app/globals.css`](app/globals.css)** → the `:root` CSS variables
   (used by gradients, the custom cursor, and the OG image).

| Token | Default | Usage |
| --- | --- | --- |
| `brand.blue` | `#1E3A8A` | Deep primary blue |
| `brand.accent` | `#2563EB` | Links / accents |
| `brand.green` | `#10B981` | Highlights / success |
| `brand.ink` | `#0F172A` | Body text |
| `brand.slate` | `#64748B` | Secondary text |

The blue→green gradient is the `.brand-gradient` / `.brand-gradient-text`
utilities in `globals.css`.

**Font:** Poppins is loaded via `next/font/google` in
[`app/layout.tsx`](app/layout.tsx). Change the import there to use a different
family.

---

## Wiring up the contact form

The form posts JSON to [`app/api/contact/route.ts`](app/api/contact/route.ts),
which validates the payload, **logs it to the server console**, and returns
`200`. There is a clearly marked `TODO` where you can connect a real
destination — send an email (Resend, SendGrid, Nodemailer), forward to a CRM, or
store in a database.

---

## Accessibility & performance notes

- Semantic landmarks (`header`/`main`/`section`/`footer`), labeled form fields,
  visible focus rings, and keyboard-navigable menu.
- All motion respects `prefers-reduced-motion` (animations collapse to simple
  fades / are disabled).
- The custom cursor only activates on fine-pointer, motion-OK devices.
- Images use `next/image`; below-the-fold content isn't marked `priority`.
- Metadata, Open Graph, favicon, and a dynamic OG image are configured for SEO.
