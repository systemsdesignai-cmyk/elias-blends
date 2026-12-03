import type { PortfolioCategoryId, PortfolioMediaRecord } from './types';

export interface PortfolioCategoryTab {
  id: PortfolioCategoryId;
  label: string;
}

export const portfolioCategoryTabs: PortfolioCategoryTab[] = [
  { id: 'all', label: 'All Cuts' },
  { id: 'featured', label: 'Featured' },
  { id: 'fades', label: 'Fades' },
  { id: 'tapers', label: 'Tapers' },
  { id: 'curls', label: 'Curls' },
  { id: 'before-after', label: 'Before & After' },
];

/**
 * Published authentic portfolio records.
 * Kept empty until authentic client haircut photos/videos with signed client consent are uploaded.
 */
const publishedPortfolioRecords: PortfolioMediaRecord[] = [];

/**
 * Interactive sample records used ONLY when the visitor explicitly enables
 * the non-client interactive gallery preview to test filtering, fullscreen viewing,
 * short clip playback UI, and Before/After comparison sliders.
 */
const sampleInteractionRecords: PortfolioMediaRecord[] = [
  {
    id: 'sample-fade-01',
    slug: 'mid-drop-fade-sample',
    title: 'Mid Drop Fade Blend',
    category: 'fades',
    categoryLabel: 'Fades',
    mediaKind: 'photo',
    featured: true,
    aspectRatio: '3:4',
    mediaUrl: null,
    cutNotes: 'Seamless skin-to-crown blend dropping cleanly behind the ear.',
    isClientConsented: false,
    isSamplePreviewOnly: true,
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'sample-video-02',
    slug: 'taper-reel-sample',
    title: '360° Low Taper Showcase',
    category: 'tapers',
    categoryLabel: 'Tapers',
    mediaKind: 'video',
    featured: true,
    aspectRatio: '3:4',
    mediaUrl: null,
    durationSeconds: 18,
    cutNotes: 'Short 360-degree turn reel highlighting temple and nape detail.',
    isClientConsented: false,
    isSamplePreviewOnly: true,
    createdAt: '2026-01-02T00:00:00Z',
  },
  {
    id: 'sample-before-after-03',
    slug: 'full-blend-compare-sample',
    title: 'Full Blend Transformation',
    category: 'before-after',
    categoryLabel: 'Before & After',
    mediaKind: 'before-after',
    featured: true,
    aspectRatio: '3:4',
    mediaUrl: null,
    beforeMediaUrl: null,
    afterMediaUrl: null,
    cutNotes: 'Drag the comparison handle to preview the interactive before-and-after reveal.',
    isClientConsented: false,
    isSamplePreviewOnly: true,
    createdAt: '2026-01-03T00:00:00Z',
  },
  {
    id: 'sample-curls-04',
    slug: 'defined-curls-taper-sample',
    title: 'Defined Curls & Crisp Lineup',
    category: 'curls',
    categoryLabel: 'Curls',
    mediaKind: 'photo',
    featured: false,
    aspectRatio: '3:4',
    mediaUrl: null,
    cutNotes: 'Preserves full natural curl texture with sharp geometric framing.',
    isClientConsented: false,
    isSamplePreviewOnly: true,
    createdAt: '2026-01-04T00:00:00Z',
  },
  {
    id: 'sample-before-after-05',
    slug: 'taper-refresh-compare-sample',
    title: 'Taper & Shape-Up Refresh',
    category: 'before-after',
    categoryLabel: 'Before & After',
    mediaKind: 'before-after',
    featured: false,
    aspectRatio: '3:4',
    mediaUrl: null,
    beforeMediaUrl: null,
    afterMediaUrl: null,
    cutNotes: 'Side-by-side comparison slot ready for authentic client transformation photography.',
    isClientConsented: false,
    isSamplePreviewOnly: true,
    createdAt: '2026-01-05T00:00:00Z',
  },
];

export const portfolioRepository = {
  getPublishedItems(): PortfolioMediaRecord[] {
    return publishedPortfolioRecords.filter(
      (item) => item.isClientConsented && !item.isSamplePreviewOnly
    );
  },

  getSamplePreviewItems(): PortfolioMediaRecord[] {
    return sampleInteractionRecords;
  },

  filterItems(
    items: PortfolioMediaRecord[],
    category: PortfolioCategoryId
  ): PortfolioMediaRecord[] {
    if (category === 'all') return items;
    if (category === 'featured') return items.filter((item) => item.featured);
    return items.filter((item) => item.category === category);
  },
};
