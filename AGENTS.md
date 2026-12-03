# AGENTS.md — Elias Blends Frontend Protection & Engineering Guardrails

This repository contains the **visually approved Elias Blends customer-facing frontend baseline** (documented in `FRONTEND-BASELINE.md`). All future agents and developers working on backend integration, Supabase, cloud storage, or the private owner studio MUST obey these rules strictly.

---

## 1. Non-Negotiable Frontend Freeze Rules

Do **NOT** modify, redesign, refactor, or replace the approved visual experience unless explicitly instructed by the project owner:

1. **Preserve Approved Visual Identity:**
   - Keep the approved black (`#000000` / `#060608`), off-white (`#F7F5F0`), electric red (`#E11D2E`), and royal blue (`#1446D8`) palette in `src/index.css`.
   - Keep the typography pairing (`Barlow Condensed`, `Permanent Marker`, `Manrope`) in `index.html` and `src/index.css`.
   - Never redesign, crop, distort, or put rectangular box borders around `/assets/aistudio/01_Approved_Logo_973a2886.png` or `/assets/aistudio/05_Logo_Without_Slogan_197e8ee0.png`.
   - Preserve the focal crop (`object-cover object-[42%_34%] scale-[1.12]`) on `/assets/aistudio/03_Real_Barber_Photo_149366db.jpg`.
2. **Preserve Approved Mobile Layout & Navigation:**
   - Do not alter the responsive breakpoints, sticky 3-zone top bar, mobile drawer, or 60px mobile bottom quick-action bar in `src/components/layout/Navbar.tsx`.
   - Never add admin login buttons, owner studio links, debug badges, or telemetry bars to the public navigation or header.
3. **Preserve Approved Pricing & Direct Booking Journey:**
   - Do not alter confirmed prices (`$20` standard haircut, `25%` off → `$15` first-time standard haircut, `$30` flat house call excluding first-time discount) unless owner-approved data overrides them cleanly.
   - Preserve the 3-step booking interface in `src/components/sections/TakeASeatBooking.tsx`, WhatsApp deep link (`https://wa.me/13017689660?text=...`), Instagram DM link (`https://ig.me/m/elias_blends`), profile fallback, manual copy button, and non-automatic confirmation disclaimer.
   - Never claim an appointment is automatically confirmed when WhatsApp or Instagram opens.
4. **Preserve Approved Cinematic Motion System:**
   - Treat `src/components/motion/CinematicIntro.tsx`, `src/components/motion/SignatureTransitions.tsx`, `src/components/motion/CartoonAssets.tsx`, `src/components/motion/gsapConfig.ts`, and `src/hooks/useMotionEnvironment.ts` as **protected modules**.
   - Never remove Skip, Replay, silent playback, `prefers-reduced-motion` support, `fastScrollEnd: true`, or desktop-only `gsap.matchMedia` hero parallax.
   - Never introduce scroll hijacking, pinned sections, or layout-thrashing animations.

---

## 2. Approved Extension Points for Future Backend Integration

When connecting Supabase (database, storage, authentication) or building the private owner moderation studio:

- **Extend Data Repositories, Not Visual Layouts:**
  - Wire Supabase queries and mutations behind `src/data/portfolioRepository.ts`, `src/data/reviewsRepository.ts`, and `src/data/types.ts` (or companion async service modules).
  - Keep static fallbacks in `src/config/business.ts` and `src/config/services.ts` so the public page renders immediately without blocking on network requests or showing blank pricing.
- **Strict Content Authenticity & Moderation Security:**
  - Public portfolio queries MUST return only records with `isClientConsented === true` and `isSamplePreviewOnly === false`. Never expose internal sample fixtures in production UI.
  - Public review queries MUST return only `status === 'published'` records enforced via database Row Level Security (RLS).
  - Public review submissions MUST insert strictly as `status = 'pending_moderation'` and only show a real submission confirmation after a verified backend `200/201` response.
- **Isolate the Private Owner Studio:**
  - Mount any future owner authentication and moderation studio on a dedicated isolated route/entry point (e.g., `/studio` or lazy-loaded chunk) so it adds zero bundle weight and zero UI chrome to the public customer landing page.
- **Secrets & Environment Safety:**
  - Never commit `.env` files or service-role keys. Document public environment variables only in `.env.example`.

---

## 3. Mandatory Pre-Completion Verification Checklist

Before completing any future change touching this repository:

1. Run `npm run lint` (`tsc --noEmit`) — must pass with 0 errors.
2. Run `npm run build` (`vite build`) — must succeed cleanly.
3. Verify core business & booking invariants have not regressed:
   - Standard cut = `$20`, First-time standard cut = `$15`, House call = `$30` (never discounted).
   - WhatsApp booking link starts with `https://wa.me/13017689660?text=` and URL-encodes dynamic fields cleanly.
   - Instagram DM points to `https://ig.me/m/elias_blends` with profile fallback `https://www.instagram.com/elias_blends/`.
4. Verify no public dev toggles, sample cards, fake reviews, or broken brand asset URLs were introduced.
5. Do not claim live browser, visual, or FPS profiling passed unless actually executed.
