# CONTEXT_AI — Change Log

Structured log of all project changes for AI context continuity.

---

## 2026-07-02 — Initial project setup + Hero section

**What was done:**
- Scaffolded Next.js 16.2.10 project (App Router, TypeScript, Tailwind CSS v4)
- Initialized Git repository
- Installed dependencies: framer-motion, gsap, lenis, lucide-react, clsx, tailwind-merge
- Configured design system tokens in `globals.css` (colors, grain overlay, effects)
- Created full-screen Hero section with video background, logo, manifest, CTA
- Set up Lenis smooth scroll via ClientProviders
- Added placeholder section for future landing blocks

**Files created / modified:**
| File | Action | Notes |
|------|--------|-------|
| `package.json` | Created | Next 16, dev script with `--webpack` for Windows |
| `tsconfig.json` | Created | Strict TS, `@/*` alias |
| `next.config.ts` | Created | reactStrictMode enabled |
| `postcss.config.mjs` | Created | Tailwind v4 PostCSS |
| `eslint.config.mjs` | Created | ESLint 9 + next config |
| `.gitignore` | Created | Standard Next.js ignores |
| `lib/utils.ts` | Created | `cn()` utility (clsx + tailwind-merge) |
| `app/globals.css` | Created | Design tokens, grain, chromatic/CTA effects |
| `app/layout.tsx` | Created | Space Grotesk + Inter fonts, SEO metadata |
| `app/page.tsx` | Created | Hero + placeholder next section |
| `components/sections/Hero.tsx` | Created | Full hero with video, animations, CTA |
| `components/SmoothScroll.tsx` | Created | Lenis wrapper |
| `components/ClientProviders.tsx` | Created | Client-side providers shell |
| `CONTEXT_AI.md` | Created | This change log |

**Assets used (pre-existing):**
- `public/assets/oueno-vibe-hero.webm`
- `public/assets/oueno_logo.png`

**Context references:**
- `OUENO-Landing-Desc.md` — section structure & vibe
- `DESIGN_SYSTEM.md` — colors, typography, motion principles
- `ref-docs/ANALYSIS-old-oueno.md` — grain overlay, Lenis, architecture patterns

---

## 2026-07-02 — Logo replacement (PNG → WebM alpha)

**What was done:**
- Replaced static logo `oueno_logo.png` with animated alpha-channel video `oueno-logo.webm`
- Pinned logo to top center of hero viewport (outside parallax content block)
- Preserved sizing (`w-48 md:w-64 lg:w-72`), `logo-glow` effect and fade-up animation

**Files modified:**
| File | Action | Notes |
|------|--------|-------|
| `components/sections/Hero.tsx` | Modified | `Image` → `<video>`, positioned `absolute top-6` |
| `CONTEXT_AI.md` | Modified | This log entry |

**Asset used:**
- `public/assets/oueno-logo.webm` (new, alpha channel)

---

## 2026-07-02 — Sticky logo on scroll

**What was done:**
- Changed logo positioning from `absolute` to `fixed` — logo stays at top center during entire landing scroll
- Raised z-index to `z-50` so logo remains above all sections

**Files modified:**
| File | Action | Notes |
|------|--------|-------|
| `components/sections/Hero.tsx` | Modified | `absolute` → `fixed`, `z-20` → `z-50` |
| `CONTEXT_AI.md` | Modified | This log entry |

---

## 2026-07-02 — Mobile video autoplay & iOS logo fallback

**What was done:**
- Added forced video playback via `useForceVideoPlay` hook (muted, playsinline, retry on visibility/touch)
- Hidden native WebKit play buttons via CSS + `controls={false}`
- iOS/Safari logo fallback: static PNG + CSS glow/color-shift animation (WebM alpha unsupported)
- iOS background: gradient fallback when WebM unavailable; MP4 source added for future `oueno-vibe-hero.mp4`
- Device detection utilities in `lib/device.ts`

**Files created / modified:**
| File | Action | Notes |
|------|--------|-------|
| `components/sections/Hero.tsx` | Modified | Conditional video/PNG, refs, all video attrs |
| `lib/device.ts` | Created | iOS/Safari/WebM detection |
| `lib/useForceVideoPlay.ts` | Created | Force autoplay hook |
| `app/globals.css` | Modified | `.hero-video`, `.logo-fallback-animate`, `.hero-bg-fallback` |
| `CONTEXT_AI.md` | Modified | This log entry |

---

## 2026-07-03 — npm scripts verification

**What was done:**
- Verified `npm run build` exits with code 0 (success)
- Verified `npm run dev` starts on http://localhost:3000 (HTTP 200)
- Identified `npm run start` failure: port 3000 busy when dev server is running
- Added `postbuild` script with explicit success message

**Files modified:**
| File | Action | Notes |
|------|--------|-------|
| `package.json` | Modified | `postbuild` success log |
| `CONTEXT_AI.md` | Modified | This log entry |

---

## 2026-07-03 — Hero: WebM logo on mobile + video autoplay fix

**What was done:**
- Removed PNG logo fallback — `oueno-logo.webm` used on all devices including mobile
- Background video always rendered (no gradient fallback), MP4 + WebM sources
- Enhanced `useForceVideoPlay`: retry on scroll, touch, pointer, visibility events
- Added `.hero-logo-video` styles for transparency; `mix-blend-mode: screen` on touch devices
- Extended WebKit CSS to hide native play buttons

**Files modified:**
| File | Action | Notes |
|------|--------|-------|
| `components/sections/Hero.tsx` | Modified | Always WebM logo + bg video, shared videoProps |
| `lib/useForceVideoPlay.ts` | Modified | Stronger autoplay retry logic |
| `app/globals.css` | Modified | Logo transparency + media controls hiding |
| `CONTEXT_AI.md` | Modified | This log entry |

---

## 2026-07-03 — Sticky logo across entire landing

**What was done:**
- Extracted logo into `StickyLogo` component, mounted in `layout.tsx` outside Lenis scroll wrapper
- Fixed logo disappearing on scroll (Lenis `transform` broke `position: fixed` inside Hero)
- Logo now stays fixed at top center across all sections on mobile and desktop
- Removed logo markup from `Hero.tsx` — Hero content unchanged

**Files created / modified:**
| File | Action | Notes |
|------|--------|-------|
| `components/StickyLogo.tsx` | Created | WebM logo, `useForceVideoPlay`, fixed positioning |
| `app/layout.tsx` | Modified | `<StickyLogo />` before `<ClientProviders>` |
| `components/sections/Hero.tsx` | Modified | Logo block removed |
| `app/globals.css` | Modified | `.sticky-logo` fixed styles, z-index 10000 |
| `CONTEXT_AI.md` | Modified | This log entry |