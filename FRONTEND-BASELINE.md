# ELIAS BLENDS — Approved Frontend Baseline & Production Freeze

**Status:** Visually Approved Frontend Baseline (Pre-Backend Freeze)  
**Brand:** ELIAS BLENDS — *"Blend In. Stand Out."*  
**Location:** Wheaton, Maryland, USA  
**Scope:** Customer-facing static React + TypeScript + Tailwind CSS + GSAP storefront. Zero backend infrastructure, authentication, database, or paid services configured in this baseline.

---

## 1. Approved Brand Identity & Visual Design System

### Authoritative Brand Assets (`src/config/assets.ts`)
Do not redesign, stretch, re-color, or frame these assets inside rectangular cards:
- **Primary Hero Artwork:** `/assets/aistudio/01_Approved_Logo_973a2886.png` — Integrated seamlessly into the `#000000` hero canvas using `.eb-logo-seamless` radial feathering and `mix-blend-lighten`.
- **Compact Navigation & Footer Mark:** `/assets/aistudio/05_Logo_Without_Slogan_197e8ee0.png` — Used in sticky `Navbar` and `Footer`.
- **Authentic Barber Photograph:** `/assets/aistudio/03_Real_Barber_Photo_149366db.jpg` — Used in `TheArtBarber` with focal crop `aspect-[4/5] object-cover object-[42%_34%] scale-[1.12]` centering Elias and the active haircut.

### Color System (`src/index.css`)
| Token | Hex | Role |
| :--- | :--- | :--- |
| `--eb-canvas-pure` | `#000000` | Hero & Intro pure ink stage |
| `--eb-canvas` | `#060608` | Primary page canvas |
| `--eb-surface-1` | `#0D0D12` | Primary elevated section/panel surface |
| `--eb-surface-2` | `#14141C` | Secondary interactive surface |
| `--eb-border` | `#242430` | Hairline structural borders |
| `--eb-text-primary` | `#F7F5F0` | Primary off-white ink typography |
| `--eb-text-secondary` | `#C2C2CE` | Body copy and metadata |
| `--eb-text-muted` | `#888898` | Secondary labels and disclaimers |
| `--eb-red` | `#E11D2E` | Primary CTA, brand accent, strike-throughs |
| `--eb-red-hover` | `#C51424` | Primary button hover state |
| `--eb-blue` | `#1446D8` | Secondary comic ink slashes & barber pole stripe |
| `--eb-gold` | `#F5B700` | Star ratings |

### Typography (`index.html` & `src/index.css`)
- **Display Condensed:** `Barlow Condensed` (weights 600, 700, 800; italic 700/800) — oversized headlines, pricing figures (`tabular-nums`), and brand wordmark.
- **Graffiti Accent:** `Permanent Marker` — `"STAND OUT."` and major chapter headlines (`FIRST TIME GETTING BLENDED?`, `THE TRANSFORMATION`, `THE ART BEHIND THE BLEND`, `OUR MENU`, `THE BLENDED CLUB`, `YOUR NEXT LOOK STARTS HERE.`).
- **Body & UI:** `Manrope` (weights 400, 500, 600, 700) — high-legibility body copy, forms, and navigation.

### Visual Primitives & Restraint Rules
- **Halftone Textures:** `.eb-halftone`, `.eb-halftone-dense`, `.eb-halftone-red`, `.eb-halftone-blue`.
- **Signature Motifs:** Moving red/white/blue barber-pole stripe divider (`BarberStripeDivider`), jagged `.eb-brush-band` clip for `"25% OFF"`, comic diagonal ink slashes, crisp `1.75px–2px` inline SVG icons (`src/components/ui/Icons.tsx`, zero emojis).
- **Anti-Slop Constraints:** No generic SaaS rounded-card grids, no fake urgency/scarcity, no stock or AI-generated haircut photos, no fabricated reviews, and no developer-only toggles or technical jargon in public views.

---

## 2. Confirmed Business & Pricing Rules (`src/config/business.ts`, `src/config/services.ts`, `src/utils/booking.ts`)

| Rule | Confirmed Value |
| :--- | :--- |
| Standard Haircut | `$20` |
| First-Time Client Discount | `25% OFF` (Standard Haircut only) |
| First-Time Standard Haircut | `$15` |
| House Call | `$30` flat (explicitly excluded from first-time discount) |
| Service Area | Wheaton, Maryland, USA |
| WhatsApp Direct Booking | `+1 (301) 768-9660` → `https://wa.me/13017689660?text=<URL-encoded message>` |
| Instagram Direct Message | `@elias_blends` → `https://ig.me/m/elias_blends` (auto-copies booking request first) |
| Instagram Profile Fallback | `https://www.instagram.com/elias_blends/` |
| Confirmation Policy | Messaging Elias requests an appointment; never implies automatic confirmation. |

---

## 3. Frontend Architecture & Module Map

```text
src/
├── App.tsx                                   # Shared service/first-time state, section observer, intro lifecycle
├── main.tsx                                  # React 19 entry point
├── index.css                                 # Design tokens, typography classes, GPU CSS keyframes, reduced-motion
├── config/
│   ├── assets.ts                             # Authoritative brand image registry
│   ├── business.ts                           # Centralized business contact, location, copy, confirmation disclaimer
│   └── services.ts                           # Confirmed services ($20 / $30) & first-time offer ($15 / 25% off)
├── data/
│   ├── types.ts                              # Supabase-ready typed domain contracts (Portfolio & Reviews)
│   ├── portfolioRepository.ts                # Data access boundary (published vs. internal test fixtures)
│   └── reviewsRepository.ts                  # Data access boundary + strict review form validation
├── hooks/
│   └── useMotionEnvironment.ts               # prefers-reduced-motion, tab visibility, low-power detection (no resize churn)
├── utils/
│   ├── booking.ts                            # Pure pricing math, DM composer, WhatsApp/Instagram URL builders
│   └── share.ts                              # Web Share API + clipboard fallback (Share & Recommend to a Friend)
└── components/
    ├── layout/
    │   ├── Navbar.tsx                        # Sticky 3-zone header, mobile drawer, 60px mobile bottom thumb bar
    │   └── Footer.tsx                        # Brand mark, navigation, Book Again, WhatsApp/IG links, Share, Replay Intro
    ├── motion/
    │   ├── gsapConfig.ts                     # Single GSAP/ScrollTrigger registration, studio easings, fast-scroll helpers
    │   ├── CartoonAssets.tsx                 # Custom cartoon SVGs (Clipper, Barber Pole w/ useId, Straight Razor, Chair)
    │   ├── CinematicIntro.tsx                # 2.5s commercial opening + Transition 01 (Barber Pole Portal)
    │   └── SignatureTransitions.tsx          # Transitions 02–06 (Clipper, Graffiti, Razor, Perfect Fade, Take a Seat)
    ├── sections/
    │   ├── HeroArrival.tsx                   # Chapter 01 — Hero, seamless logo, desktop-only parallax, craft strip
    │   ├── FirstTimeOffer.tsx                # Chapter 02 — First-Chair Welcome 25% OFF ($20 -> $15)
    │   ├── TransformationPortfolio.tsx       # Chapter 03 — Branded IG invitation & Supabase-ready gallery/lightbox/slider
    │   ├── TheArtBarber.tsx                  # Chapter 04 — Authentic barber photo & grounded craftsmanship copy
    │   ├── ServiceMenu.tsx                   # Chapter 05 — Synchronized service selection, toggle & price sheet
    │   ├── BlendedClubReviews.tsx            # Chapter 06 — Honest community invitation, published grid & validated composer
    │   └── TakeASeatBooking.tsx              # Chapter 07 — 3-step booking, WhatsApp/IG handoff, Book Again & Share strip
    └── ui/
        ├── BarberStripeDivider.tsx           # GPU-animated stripe divider (auto-pauses offscreen & inactive tab)
        └── Icons.tsx                         # Lightweight inline SVG icons
```

---

## 4. Approved Cinematic Motion & Animation Specification

### Global Motion Safeguards (`gsapConfig.ts`, `useMotionEnvironment.ts`)
- `ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true })` registered once.
- Pre-paint setup via `useIsomorphicLayoutEffect` prevents initial flicker.
- Every scroll transition includes `once: true`, `fastScrollEnd: true`, `onLeave: () => tl.progress(1)`, `onEnterBack: () => tl.progress(1)`, and `isAlreadyScrolledPast()` mount checks so fast scrolling, reverse scrolling, anchor jumps, or mid-page reloads never leave content hidden or obstructed.
- `prefers-reduced-motion: reduce` bypasses the intro and all scroll animations immediately.
- Offscreen and inactive-tab ambient CSS animations (`BarberStripeDivider`, rotating `IllustratedBarberPoleSvg`, halftone drift) pause automatically.
- Hero parallax runs strictly on desktop via `gsap.matchMedia('(min-width: 1024px)')` so mobile touch scrolling has zero ScrollTrigger scrub overhead.

### Opening Sequence & Six Signature Transitions
1. **Branded Intro (~2.5s) + Transition 01 — Barber Pole Portal (`CinematicIntro.tsx`):** Plays once per browser session (`sessionStorage` key `elias_blends_intro_played_v1`), silent, skippable via button or `Escape`, replayable from Footer. Choreographs clipper ignition + electric-blue hairline → blade-locked GPU curtain artwork reveal → hero-matched ink slashes & barber pole depth → brush-masked `"ELIAS BLENDS"` → `"BLEND IN. STAND OUT."` lockup → opposing diagonal Barber Pole Portal blades parting onto vertically aligned `HeroArrival`.
2. **Transition 02 — Clipper Reveal (`TransformationPortfolio`):** Sweeps custom illustrated clipper across the top seam, retracting a GPU `scaleX` curtain tightly behind the blade teeth with subtle gravity-eased trim ticks (4 on low-power devices, 7 on desktop).
3. **Transition 03 — Graffiti Takeover (`FirstTimeOffer`):** GPU-transformed royal-blue and red comic ink slashes introduce the headline, pop `"25% OFF"`, and sweep an electric-red strike across `$20` directly motivating the crisp `$15` reveal.
4. **Transition 04 — Razor Slice (`ServiceMenu`):** Illustrated straight razor leads a diagonal metallic beam across the upper seam, parting lightweight top-seam ink ribbons cleanly (`autoAlpha: 0` on completion) as pricing enters.
5. **Transition 05 — Perfect Fade (`BlendedClubReviews`):** Slower, softer `power2.out` halftone gradient dissolve contrasting gently against the mechanical clipper/razor rhythms.
6. **Transition 06 — Take a Seat (`TakeASeatBooking`):** Articulated cartoon barber chair swivels gently on its hydraulic pedestal (`.eb-chair-swivel-group`) as `"YOUR NEXT LOOK STARTS HERE."` appears without ever delaying or blocking form controls.

---

## 5. Approved Functional Components & Customer Journey

- **Navigation (`Navbar.tsx`):** Sticky single-row desktop top bar (`Home`, `Cuts`, `Pricing`, `Reviews`, `Book`, plus `Book a Cut` CTA), accessible mobile menu drawer, and persistent 60px mobile bottom quick-action bar with elevated central `Book` button.
- **Synchronized Pricing & Booking State (`App.tsx`):** `selectedServiceId` and `isFirstTimeClient` stay synchronized across `FirstTimeOffer` (`Claim Your First Cut`), `ServiceMenu`, `TakeASeatBooking`, and `Book Again ($20)`.
- **3-Step Direct Booking (`TakeASeatBooking.tsx`):**
  1. Choose Service (`Standard Haircut` or `House Call`) + First-Time 25% off checkbox.
  2. Choose Preferred Date, Time Window, plus optional Name, Haircut Style, and House-Call Area (shown when House Call is selected).
  3. Live formatted request message with `Copy Message`, primary `Book on WhatsApp` (`https://wa.me/13017689660?text=...`), `Copy & DM @elias_blends` (`https://ig.me/m/elias_blends`), Instagram profile fallback, and explicit non-automatic confirmation disclaimer.
- **Retention & Organic Sharing (`TakeASeatBooking.tsx`, `Footer.tsx`, `src/utils/share.ts`):** `Book Again ($20)`, `Share Elias Blends`, and `Recommend to a Friend` using native `navigator.share` with clipboard fallback (zero accounts, loyalty points, or invented referral rewards).

---

## 6. Future Backend Integration Interfaces (Supabase-Ready Contracts)

Future backend integration MUST bind to these existing typed boundaries instead of rewriting visual components:

### A. Business Configuration (`src/config/business.ts` & `src/config/services.ts`)
- `BusinessConfig`: brand text, location metadata, `contact.instagramHandle`, `contact.instagramDmUrl`, `contact.instagramProfileUrl`, `contact.whatsappNumber`, `contact.whatsappDisplay`, and `bookingPolicy`.
- `ServiceItem` & `PromotionalOffer`: `id: 'standard' | 'house-call'`, `basePrice`, `eligibleForFirstTimeDiscount`, `discountPercent`, `discountedPrice`.
- **Future Integration Rule:** If settings become database-driven (e.g., `business_settings` table), hydrate these interfaces with safe fallback to the static defaults in `src/config/*` so initial render never blocks or flashes empty pricing.

### B. Portfolio Interface (`src/data/types.ts` & `src/data/portfolioRepository.ts`)
```ts
export type PortfolioCategoryId = 'all' | 'featured' | 'fades' | 'tapers' | 'curls' | 'before-after';
export type PortfolioMediaKind = 'photo' | 'video' | 'before-after';

export interface PortfolioMediaRecord {
  id: string;
  slug: string;
  title: string;
  category: Exclude<PortfolioCategoryId, 'all' | 'featured'>;
  categoryLabel: string;
  mediaKind: PortfolioMediaKind;
  featured: boolean;
  aspectRatio: '3:4';
  mediaUrl: string | null;
  posterUrl?: string | null;
  beforeMediaUrl?: string | null;
  afterMediaUrl?: string | null;
  durationSeconds?: number | null;
  cutNotes: string;
  isClientConsented: boolean;
  isSamplePreviewOnly: boolean;
  createdAt: string;
}
```
- **Repository Contract (`portfolioRepository`):**
  - `getPublishedItems()` returns strictly `isClientConsented && !isSamplePreviewOnly` records.
  - `filterItems(items, category)` handles category/featured filtering.
  - `getSamplePreviewItems()` is strictly internal for automated testing and must never render in public production.
- **UI Automatic Activation:** `TransformationPortfolio.tsx` automatically switches from the branded Instagram invitation to the full filterable gallery + lightbox + video player + before/after slider as soon as `publishedItems.length > 0`.

### C. Reviews & Moderation Interface (`src/data/types.ts` & `src/data/reviewsRepository.ts`)
```ts
export type ReviewPublicationStatus = 'pending_moderation' | 'published' | 'rejected' | 'sample_preview';

export interface ReviewRecord {
  id: string;
  authorName: string;
  rating: number;
  serviceId: ServiceId;
  serviceLabel: string;
  comment: string;
  publishedAtLabel: string;
  status: ReviewPublicationStatus;
  photoUrl?: string | null;
  hasPublicationConsent: boolean;
  hasPhotoConsent: boolean;
  isSamplePreviewOnly: boolean;
}

export interface ReviewSubmissionInput {
  authorName: string;
  rating: number;
  serviceId: ServiceId;
  serviceLabel: string;
  comment: string;
  hasPublicationConsent: boolean;
  photoFile: File | null;
  hasPhotoConsent: boolean;
}
```
- **Repository Contract (`reviewsRepository`):**
  - `getPublishedReviews()` returns strictly `status === 'published' && !isSamplePreviewOnly` records.
  - `validateSubmission(input)` enforces name length (2–48), integer rating (1–5), comment length (12–500), mandatory `hasPublicationConsent`, image MIME/size (`<= 5 MB`), and `hasPhotoConsent` when a photo is attached.
- **Future Moderation Rule:** Public anonymous `INSERT` must write strictly with `status = 'pending_moderation'`. Public `SELECT` must filter strictly to `status = 'published'` via Row Level Security (RLS). Owner moderation actions must live on an isolated private route without altering the public storefront.

---

## 7. Recoverable GitHub Checkpoint Procedure

`.gitignore` is already configured to exclude `node_modules/`, `dist/`, `build/`, `coverage/`, logs, and `.env*` secrets while preserving `.env.example`.

To create a clean, recoverable GitHub freeze tag before starting backend work:

```bash
git init
git checkout -b main
git add .
git commit -m "chore(freeze): approve Elias Blends v1.0 frontend baseline"
git tag -a v1.0.0-frontend-freeze -m "Approved Elias Blends customer-facing frontend baseline (pre-backend)"
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main --tags
```

To restore the approved frontend at any time in the future:
```bash
git checkout v1.0.0-frontend-freeze
```
