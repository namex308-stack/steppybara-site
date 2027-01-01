<div align="center">

<img src="docs/assets/portrait_7249d7e2.webp" alt="Steppybara Mascot — Mochi" width="140" />

# Steppybara Website

**An offline-first, zero-account Android walking companion that grows Mochi through 8 permanent lifetime stages.**

[![GitHub Pages](https://img.shields.io/badge/Live%20Site-GitHub%20Pages-1F6E43?style=for-the-badge)](https://namex308-stack.github.io/steppybara-site/)
[![YouTube](https://img.shields.io/badge/Watch-YouTube%20Channel-DC2626?style=for-the-badge&logo=youtube&logoColor=white)](https://youtube.com/@steppybara?si=7d97b-xMPjTtLM-K)
[![TikTok](https://img.shields.io/badge/Follow-TikTok-0F172A?style=for-the-badge&logo=tiktok&logoColor=white)](https://www.tiktok.com/@steppybar3)
[![License](https://img.shields.io/badge/License-Apache%202.0-8C5A3C?style=for-the-badge)](LICENSE)

[Live Website (EN)](https://namex308-stack.github.io/steppybara-site/) · [النسخة العربية (RTL)](https://namex308-stack.github.io/steppybara-site/ar/) · [YouTube](https://youtube.com/@steppybara?si=7d97b-xMPjTtLM-K) · [Blog](https://namex308-stack.github.io/steppybara-site/blog/) · [Privacy Policy](https://namex308-stack.github.io/steppybara-site/privacy.html)

</div>

---

## Overview

Static, zero-dependency, bilingual (English LTR & Arabic RTL) marketing, compliance, and blog website for **Steppybara** — an emotional Android walking companion powered locally by Google Health Connect (`READ_STEPS`).

- **Zero accounts, ads, cookies, or trackers** — no analytics scripts, no third-party fonts, and no `localStorage`/`sessionStorage`.
- **Interactive web experience** — dropdown-driven navigation, live hero stage previewer, 8-stage lifetime evolution & pose simulator, screenshot carousel, and searchable blog.
- **Full EN / AR RTL parity** — separate indexable English (`/`) and Arabic (`/ar/`) pages with reciprocal `canonical` & `hreflang` links and Western `0–9` numerals preserved throughout.
- **Launch status:** App is pre-launch (not yet published on Google Play). Support email and Play Store URL remain explicit `null` placeholders in [`docs/site-config.js`](docs/site-config.js) until confirmed.

## Media & Demo

- **YouTube Channel & Demo:** [https://youtube.com/@steppybara?si=7d97b-xMPjTtLM-K](https://youtube.com/@steppybara?si=7d97b-xMPjTtLM-K)
- **TikTok:** [https://www.tiktok.com/@steppybar3](https://www.tiktok.com/@steppybar3)
- **Local Demo Video:** [`docs/assets/demo.mp4`](docs/assets/demo.mp4)

<div align="center">
  <img src="docs/assets/demo-poster.png" alt="Steppybara App Preview" width="720" />
</div>

## 8 Permanent Lifetime Evolution Stages

| Stage | Name | Arabic Name | Lifetime Steps |
| :---: | :--- | :--- | :---: |
| 1 | Little Pebble | الحصاة الصغيرة | `0+` |
| 2 | Curious Walker | الماشي الفضولي | `25,000+` |
| 3 | Park Stroller | متنزّه الحدائق | `100,000+` |
| 4 | Happy Trotter | العدّاء السعيد | `250,000+` |
| 5 | Trail Hiker | مستكشف الدروب | `500,000+` |
| 6 | Golden Meadow | المرج الذهبي | `1,000,000+` |
| 7 | Sunlit Champion | بطل الشمس | `2,000,000+` |
| 8 | Legend of the Path | أسطورة الدرب | `5,000,000+` |

Once unlocked, stages are permanent and never regress.

## Repository Structure

```text
docs/                         Static deploy root (served by GitHub Pages)
  index.html                  English landing page (LTR)
  ar/index.html               Arabic landing page (RTL)
  privacy.html …              Compliance & policy pages (mirrored under ar/)
  blog/ …                     5 technical & habit guides (mirrored under ar/blog/)
  share.html                  Local-only milestone preview (?stage=1..8)
  404.html                    Bilingual not-found page
  styles.css                  Shared logical LTR/RTL stylesheet & animations
  site.js                     Interactive UI, dropdowns, simulator & carousel
  site-config.js              Central launch config (social links, pending Play/email)
  assets/                     Mascot WebP artwork, screenshots & demo MP4
  icons/                      PWA & Apple touch PNG icons
  manifest.webmanifest        Web app manifest
  sitemap.xml / robots.txt    Search engine indexing metadata
  rss.xml / rss-ar.xml        Bilingual RSS feeds
  llms.txt                    Machine-readable site index
```

## Local Preview & Testing

No build step or third-party packages are required. Run locally with Node.js (or Python 3):

```sh
# Syntax check JS
node --check docs/site.js
node --check docs/site-config.js

# Serve locally on http://127.0.0.1:8000/
python3 -m http.server 8000 --directory docs
```

## Privacy Posture

- No accounts, forms, cookies, analytics, advertising, or browser storage.
- The share landing (`docs/share.html`) reads only the `stage` number (`1–8`) locally in the browser and strips any other URL parameters.
- All compliance disclosures are published under [`docs/privacy.html`](docs/privacy.html), [`docs/data-safety.html`](docs/data-safety.html), [`docs/data-deletion.html`](docs/data-deletion.html), [`docs/health-connect-disclosure.html`](docs/health-connect-disclosure.html), and [`docs/disclaimer.html`](docs/disclaimer.html).
