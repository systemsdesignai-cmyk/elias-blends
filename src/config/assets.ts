export interface BrandAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  usage: string;
}

export const brandAssets = {
  approvedLogoWithSlogan: {
    src: '/assets/aistudio/01_Approved_Logo_973a2886.png',
    alt: 'Elias Blends authoritative brand logo featuring illustrated curly-haired barber cutting hair with barber pole, clippers, scissors, crown, and Blend In. Stand Out. slogan',
    width: 1024,
    height: 1024,
    usage: 'Primary hero artwork and authoritative brand identity',
  } satisfies BrandAsset,
  compactLogoNoSlogan: {
    src: '/assets/aistudio/05_Logo_Without_Slogan_197e8ee0.png',
    alt: 'Elias Blends compact brand emblem',
    width: 1024,
    height: 1024,
    usage: 'Compact navigation bar and footer identity mark',
  } satisfies BrandAsset,
  authenticBarberPhoto: {
    src: '/assets/aistudio/03_Real_Barber_Photo_149366db.jpg',
    alt: 'Elias cutting a client’s hair with clippers while wearing gloves and a black hoodie',
    width: 1080,
    height: 1920,
    usage: 'Chapter 04 — The Art authentic craftsmanship photograph',
  } satisfies BrandAsset,
} as const;
