# 🐂 The Bullring Coaching — Website

Official website for **The Bullring Coaching** — elite online coaching.
*Discipline. Power. Legacy.*

A fast, single-page static site (plain HTML/CSS/JS — no build step) featuring:

- **Hero** with the coach, brand taglines and calls to action
- **About** — brand story and Instagram link ([@th_thebull](https://instagram.com/th_thebull))
- **Coaching** — everything included with Bullring Coaching (training, nutrition, Kahunas app, check-ins…)
- **Specialties** — Posing Coach (signature specialty), contest prep, muscle building & fat loss, lifestyle
- **Transformations** — real client before/after spotlights
- **Process** — the four steps from application to transformation
- **Intake form** — applications open pre-filled in WhatsApp, straight to the coach
- Floating WhatsApp button, mobile menu, scroll animations, self-hosted fonts

## ⚙️ Required setup: WhatsApp number

The intake form and WhatsApp buttons need the coach's number. Open **`script.js`**
and edit the first line:

```js
const WHATSAPP_NUMBER = "REPLACE_ME";
```

Use international format, **digits only** (no `+`, spaces or dashes).
Examples: UK `07123 456789` → `"447123456789"` · SA `071 234 5678` → `"27712345678"`.

Until it's set, the buttons still open WhatsApp but the sender has to pick the contact manually.

## 🚀 Running / deploying

It's a static site — open `index.html` in a browser, or host the folder anywhere
(GitHub Pages, Netlify, Vercel…). For GitHub Pages: repo **Settings → Pages →
Deploy from branch**, pick the branch and `/ (root)`.

## 📁 Structure

```
index.html        # the whole site
styles.css        # design system (black / blood-red / gold)
script.js         # WhatsApp intake form, mobile nav, scroll reveals
assets/           # logo, coach photo, transformation photos, favicon
assets/fonts/     # self-hosted Anton, Cinzel & Inter (woff2)
```
