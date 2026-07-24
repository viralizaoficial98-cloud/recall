export interface HeroSlideData {
  id: string;
  mobile: string;
  tablet: string;
  desktop: string;
}

/** Slide order maps 1:1 to hero.slides[] in the translation files. */
export const heroSlides: HeroSlideData[] = [
  {
    id: 'h1',
    mobile: '/assets/images/hero/hero-conferencia-mobile.webp',
    tablet: '/assets/images/hero/hero-conferencia-tablet.webp',
    desktop: '/assets/images/hero/hero-conferencia-desktop.webp',
  },
  {
    id: 'h2',
    mobile: '/assets/images/hero/hero-networking-mobile.webp',
    tablet: '/assets/images/hero/hero-networking-tablet.webp',
    desktop: '/assets/images/hero/hero-networking-desktop.webp',
  },
  {
    id: 'h3',
    mobile: '/assets/images/hero/hero-gala-mobile.webp',
    tablet: '/assets/images/hero/hero-gala-tablet.webp',
    desktop: '/assets/images/hero/hero-gala-desktop.webp',
  },
];
