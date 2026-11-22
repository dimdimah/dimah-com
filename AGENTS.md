# AGENTS.md — Dimah Portfolio

## Project Overview
Portfolio website for **D. Luthfi Aulia Rohman (S.Kom.)** — built with Next.js 15 + Tailwind CSS v4.
Target: **IT Support / Programmer / Systems Administration** position.
Desain UI: **Paper sketchbook** terinspirasi dari estetika https://cityrt.com/en/ — palet kertas hangat, font tulis-tangan Pangolin, bingkai SVG gambar-tangan, tape masking, grain, hover springy. **Light-only** (dark mode sudah dibuang).
Halaman: Home, Blog, Contact, Experiences/[id] (SSG), 404.

## Tech Stack
| Layer | Teknologi |
|-------|-----------|
| Framework | Next.js 15.3.8 (App Router with Route Groups) |
| Language | JavaScript (JSX) |
| UI | Komponen custom paper (`src/components/site/paper-*.jsx`) + lucide-react |
| Styling | Tailwind CSS v4 + CSS variables (token palet CityRT di `globals.css`) |
| Font | Inter (body) + Pangolin (display/hand, via next/font/google) |
| Theme | Light-only — tidak ada theme switcher / next-themes |
| Toast | sonner |
| Motion | motion (motion.dev) untuk scroll-reveal + CSS keyframes (boil, marquee, spring) |
| Backend & DB | Supabase PostgreSQL + Auth + Storage (Client & Server helpers ready) |
| Linting | ESLint 9 + eslint-config-next |

## Project Structure
```
src/
├── app/
│   ├── (site)/                       # Rute Publik (Portfolio)
│   │   ├── layout.jsx                # Shell publik (announcement bar, sticky header, footer)
│   │   ├── page.jsx                  # Beranda (hero, keahlian, pengalaman, proyek, kontak)
│   │   ├── blog/page.jsx             # Blog (placeholder card)
│   │   ├── contact/page.jsx          # Form kontak + direct channels
│   │   └── experiences/[id]/page.jsx # Detail pengalaman kerja (SSG pre-rendered)
│   ├── api/
│   │   └── contact/route.js          # Contact API endpoint (POST)
│   ├── globals.css                   # Design tokens (palet paper, utility hand-drawn)
│   ├── layout.jsx                    # Root layout (font Inter + Pangolin, toaster)
│   └── not-found.jsx                 # 404 page
├── components/
│   ├── icons/                        # Ikon SVG (hardware, network, web, analysis)
│   └── site/
│       ├── paper-frame.jsx           # Bingkai SVG wobbly + hatch shadow (signature)
│       ├── paper-doodles.jsx         # Doodle tangan + efek boil & HeroDoodles
│       ├── paper-ui.jsx              # Btn / Tag / StatusDot
│       ├── site-header.jsx           # Sticky nav (tanpa theme switcher)
│       ├── site-footer.jsx           # CTA card + link columns
│       ├── announcement-bar.jsx      # Bar atas putus-putus
│       ├── preloader.jsx             # Preloader kertas (counter + fill)
│       ├── services-stage.jsx        # Pinned horizontal card stage
│       ├── journey-steps.jsx         # Auto-advance step accordion
│       ├── highlight-slider.jsx      # Slider pencapaian
│       ├── contact-form.jsx          # Form kontak (topic pills)
│       ├── marquee.jsx               # Marquee util
│       └── motion-provider.jsx       # Scroll-reveal IntersectionObserver
├── data/
│   ├── home.js                       # 100% verified data dari PDF CV & Ijazah D. Luthfi Aulia Rohman
│   └── social.js                     # Social & direct contact links (WA, Email, LinkedIn, GitHub)
└── lib/
    └── utils.js                      # cn() helper
```

## Key Profile & Credentials (Verified from PDF)
- **Nama:** D. Luthfi Aulia Rohman
- **Gelar:** Sarjana Komputer (S.Kom.), S1 Informatika STMIK Amikom Surakarta
- **IPK:** 3,69 / 4,00 (Predikat Cumlaude)
- **Domisili:** Jatinom, Klaten, Jawa Tengah
- **Kontak:** dimaharohman@gmail.com | +62 851-6281-3769
- **Pengalaman Utama:**
  1. Magang IT — RS PKU Aisyiyah Boyolali (Agustus 2026 – Sekarang)
  2. Front-end Web Developer — Web App "Sisurat Singopuran" (Juni 2025 – Agustus 2025)
  3. Product Manager & Full-stack Dev — PKM-KC: Sistem Stok Barang QR Code (Feb 2025 – Mar 2025)
  4. Product Manager & UI/UX — Aplikasi Mobile "Harian" (Juara 1 Nasional CORISINDO)

## Scripts
```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run next lint
```

---
*Last updated: 2026-11-22*
