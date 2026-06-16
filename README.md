# ScaleCraft Agency — Landing Page

Single-page landing site for **ScaleCraft Agency**, an HVAC lead generation service.  
Built by [IOX Solutions](https://github.com/MohamedZaky0).

---

## Pages

| File | Purpose |
|---|---|
| `index.html` | Main landing page |
| `thank-you.html` | Post-booking confirmation page (shown after Cal.com redirect) |

---

## Stack

- Pure HTML + CSS + vanilla JS — zero dependencies, zero build step
- **Fonts:** Inter (700, 900) + Space Grotesk (400, 500) via Google Fonts
- **Icons:** Inline SVG only
- **Deployment:** Vercel static (drop-in, no config needed)

---

## Booking Links

| Event | URL |
|---|---|
| 15-min discovery call | `https://cal.com/scale-craft/15min` |
| 45-min full walkthrough | `https://cal.com/scale-craft/45min` |

To redirect to `thank-you.html` after booking:  
Cal.com → Event → **Advanced** → **Redirect on booking** → set URL to `https://yourdomain.com/thank-you.html`

---

## Logo Files

All logos live in `Logo/`. Use the `-removebg` variants in the HTML (transparent background).

| File | Used in |
|---|---|
| `logo_light-removebg.png` | Nav bar (white background) |
| `logo_dark-removebg.png` | Footer (dark background) |
| `logo_acsent-removebg.png` | Email headers, social posts |

---

## Brand Tokens

```css
--navy:   #1A1A2E   /* primary background */
--accent: #0066FF   /* electric blue — CTAs, highlights */
--ice:    #E8F0FF   /* light blue — subheadings on dark */
--slate:  #0A0A14   /* darkest — footer, thank-you bg */
--green:  #00B87A   /* success / guarantee */
```

---

## Animations

- Scroll progress bar (top of viewport)
- Fade-up on scroll for all sections
- Floating particles in hero
- "Guaranteed." underline sweep on load
- CountUp on stat numbers
- Shimmer sweep on CTA button
- Pulsing ring on hero button
- Most Popular card glow pulse
- Shield bounce-in on guarantee box
- Staggered check-pop on ✓ lists
- Card hover lift on step + offer cards

---

## Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import `MohamedZaky0/scalecraft-website`
3. Framework preset: **Other**
4. Click **Deploy** — no build command, no output directory needed

---

## Local Preview

Just open `index.html` in a browser — no server required.
