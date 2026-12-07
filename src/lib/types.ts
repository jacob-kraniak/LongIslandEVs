export interface SocialHandle {
  label: string;
  handle: string;
  href: string;
}

export interface LiEvsNavItem {
  id: string;
  href: string;
  label: string;
}

export interface LiEvsSite {
  brand: string;
  tagline: string;
  description: string;
  wordmark: string;
  heroImage: string;
  heroImageAlt: string;
  ogImage: string;
  backLabel: string;
  backHref: string;
  nav: LiEvsNavItem[];
  footer: {
    credit: string;
    sourceLabel: string;
    sourceHref: string;
    sourceText: string;
  };
}

export interface LiEvsLanding {
  documentTitle: string;
  headline: string;
  lede: string;
  ctas: { label: string; href: string; primary: boolean }[];
}

export interface LiEvsAbout {
  documentTitle: string;
  heading: string;
  lede: string;
  focusHeading: string;
  focus: string;
  missionHeading: string;
  mission: string[];
  deliHeading: string;
  deli: {
    label: string;
    href: string;
    note: string;
  };
}

export interface LiEvsSocials {
  documentTitle: string;
  heading: string;
  lede: string;
  socials: SocialHandle[];
}

export type LiEvsAppearanceType = "Article" | "Video" | "Podcast" | "Speaking";

export interface LiEvsMediaItem {
  title: string;
  href: string;
  /** ISO date YYYY-MM-DD when known from the source; omit if unverified. */
  date?: string;
  type: LiEvsAppearanceType;
  source: string;
  publisher: string;
  author: string;
  thumbnail: string;
  thumbnailAlt: string;
  /** Defaults to cover; use contain for logos/wordmarks. */
  thumbnailFit?: "cover" | "contain";
  note?: string;
}

export interface LiEvsMedia {
  documentTitle: string;
  heading: string;
  lede: string;
  items: LiEvsMediaItem[];
}
