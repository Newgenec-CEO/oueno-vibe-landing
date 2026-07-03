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

---

## 2026-07-03 — WebM-only video sources

**What was done:**
- Removed MP4 source from Hero background video — only `oueno-vibe-hero.webm`
- Logo already uses only `oueno-logo.webm` via `StickyLogo`

**Files modified:**
| File | Action | Notes |
|------|--------|-------|
| `components/sections/Hero.tsx` | Modified | Removed `oueno-vibe-hero.mp4` source |
| `CONTEXT_AI.md` | Modified | This log entry |

---

## 2026-07-03 — WebM-only assets + Vercel 404 fix

**What was done:**
- Removed all MP4 references from code (`lib/device.ts` deleted — unused, contained `canPlayMP4`)
- Centralized WebM paths in `lib/assets.ts`
- Video elements use direct `src` attribute (more reliable on Vercel than nested `<source>`)
- Added `vercel.json` + `next.config.ts` headers: `Content-Type: video/webm`, caching, `Accept-Ranges`

**Files created / modified / deleted:**
| File | Action | Notes |
|------|--------|-------|
| `lib/assets.ts` | Created | Single source of truth for WebM paths |
| `vercel.json` | Created | Vercel static headers for `/assets/*.webm` |
| `next.config.ts` | Modified | Matching headers for dev + prod |
| `components/sections/Hero.tsx` | Modified | `src={ASSETS.heroVideo}` |
| `components/StickyLogo.tsx` | Modified | `src={ASSETS.logoVideo}` |
| `lib/device.ts` | Deleted | Unused, contained MP4 logic |
| `CONTEXT_AI.md` | Modified | This log entry |

**Vercel deploy check:**
- Ensure `public/assets/oueno-vibe-hero.webm` and `oueno-logo.webm` are committed to git
- After deploy, verify: `https://<your-domain>/assets/oueno-vibe-hero.webm`

---

## 2026-07-03 — iPhone video autoplay + asset path audit

**What was done:**
- Verified `public/assets` filenames match `lib/assets.ts` paths (WebM only, no MP4 in code)
- Enhanced `useForceVideoPlay`: IntersectionObserver, gesture retry, `video.play()` error handling
- Extracted shared `VIDEO_PROPS` to `lib/video.ts`
- Improved logo transparency CSS for iOS (`mix-blend-mode: screen`, transparent wrapper)

**Files created / modified:**
| File | Action | Notes |
|------|--------|-------|
| `lib/video.ts` | Created | Shared autoplay video attributes |
| `lib/useForceVideoPlay.ts` | Modified | IO + DOMException handling + gesture unlock |
| `components/sections/Hero.tsx` | Modified | Uses `VIDEO_PROPS` + `ASSETS.heroVideo` |
| `components/StickyLogo.tsx` | Modified | Uses `VIDEO_PROPS` + `ASSETS.logoVideo` |
| `app/globals.css` | Modified | `.sticky-logo` + iOS logo transparency |
| `CONTEXT_AI.md` | Modified | This log entry |

**Asset paths (verified):**
| File | Path in code |
|------|-------------|
| `oueno-vibe-hero.webm` | `/assets/oueno-vibe-hero.webm` |
| `oueno-logo.webm` | `/assets/oueno-logo.webm` |

**iPhone note:** iOS WebKit may not decode WebM — JS autoplay logic runs, but playback depends on browser codec support.

---

## 2026-07-03 — MP4 audit + Vercel 404 hardening

**Audit results:**
- No `.mp4` references in `.ts`, `.tsx`, `.js`, `.json` code files
- WebM assets tracked in git: `oueno-vibe-hero.webm`, `oueno-logo.webm`
- Paths in `lib/assets.ts` match filenames in `public/assets/`

**What was done:**
- Fixed `next.config.ts` headers pattern: `/assets/:path*` (valid Next.js syntax)
- Added `.gitattributes` — `*.webm binary` (prevents git line-ending corruption)
- Added `prebuild` script — fails build if WebM assets missing from `public/assets`

**Files modified:**
| File | Action | Notes |
|------|--------|-------|
| `next.config.ts` | Modified | Fixed headers `source` pattern |
| `.gitattributes` | Created | Binary marking for webm/png |
| `package.json` | Modified | `prebuild` asset verification |
| `CONTEXT_AI.md` | Modified | This log entry |

**Vercel 404 checklist:**
1. `git ls-files public/assets/*.webm` — both files must appear
2. Push to GitHub → redeploy on Vercel
3. Test direct URLs after deploy:
   - `https://<domain>/assets/oueno-vibe-hero.webm`
   - `https://<domain>/assets/oueno-logo.webm`

---

## 2026-07-03 — Fix video request storm (1500+ requests)

**Problem:**
- `useForceVideoPlay` called `video.load()` on every retry when `readyState` was low
- `scroll` listener fired continuously via Lenis smooth scroll (~every frame)
- `error` handler retried infinitely → thousands of 206 requests to `oueno-vibe-hero.webm`
- Page hung on Vercel production

**What was done:**
- Removed `scroll` listener entirely
- Removed `video.load()` from normal play path — only reload once on fatal media error
- Added throttle: min 1.5s between play attempts
- Added caps: max 8 play attempts, max 1 error reload, then `gaveUp`
- Stop gesture listeners once video is playing
- Wait for `HAVE_FUTURE_DATA` before calling `play()` instead of forcing reload

**Files modified:**
| File | Action | Notes |
|------|--------|-------|
| `lib/useForceVideoPlay.ts` | Rewritten | No request storm, bounded retries |
| `CONTEXT_AI.md` | Modified | This log entry |