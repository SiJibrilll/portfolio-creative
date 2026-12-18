import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

export type StickerColor = 'yellow' | 'mint' | 'sky' | 'lilac' | 'peach';

export interface SiteData {
  brand: {
    name: string;
    roleBadge: string;
    tagline: string;
    quote: string;
  };
  seo: {
    siteName: string;
    defaultTitle: string;
    defaultDescription: string;
  };
  mastheadStickers: Array<{
    label: string;
    icon: string;
    color: StickerColor;
    rotate: string;
  }>;
  intro: {
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    summary: string;
    avatar: string | null;
    avatarPlaceholderTitle: string;
    avatarPlaceholderSubtitle: string;
  };
  recruiterSnapshot: Array<{ label: string; value: string }>;
  profile: {
    fullName: string;
    roleTitle: string;
    bio: string;
    email: string;
    phone: string;
    whatsappUrl: string;
    location: string;
    studioRole: string;
    itchUrl: string;
    socials: Array<{ name: string; handle: string; url: string; icon: string }>;
    skills: string[];
  };
  resumeModal: {
    title: string;
    subtitle: string;
    summary: string;
    details: string[];
  };
  experience: {
    badge: string;
    subtitle: string;
    items: Array<{
      role: string;
      studio: string;
      status: string;
      description: string;
      tags: string[];
    }>;
  };
  contactCta: {
    title: string;
    subtitle: string;
  };
}

export interface ProjectCategory {
  id: string;
  label: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  badgeColor: StickerColor;
  badgeRotate: string;
  featured: boolean;
  subtitle: string;
  detailSubtitle: string;
  summary: string;
  description: string;
  playUrl: string;
  ctaLabel: string;
  detailCtaLabel: string;
  coverImage: string | null;
  coverFit?: 'cover' | 'contain';
  posterImage: string | null;
  posterAlt: string;
  specs: {
    category: string;
    genre: string;
    engine: string;
    role: string;
    platform: string;
  };
  screenshots: Array<{
    label: string;
    image: string | null;
    fit?: 'cover' | 'contain';
  }>;
}

export interface ProjectsData {
  categories: ProjectCategory[];
  projects: ProjectItem[];
}

export interface ArtworkItem {
  id: string;
  title: string;
  category: string;
  featuredOnHome: boolean;
  image: string | null;
  alt: string;
  aspect: string;
  placeholderLabel: string;
}

export interface ArtworksData {
  headline: string;
  subtitle: string;
  artworks: ArtworkItem[];
}

function loadYaml<T>(fileName: string): T {
  const filePath = path.join(process.cwd(), 'src', 'data', fileName);
  const raw = fs.readFileSync(filePath, 'utf-8');
  return YAML.parse(raw) as T;
}

export function getSiteData(): SiteData {
  return loadYaml<SiteData>('site.yaml');
}

export function getProjectsData(): ProjectsData {
  return loadYaml<ProjectsData>('projects.yaml');
}

export function getArtworksData(): ArtworksData {
  return loadYaml<ArtworksData>('artworks.yaml');
}

export const STICKER_BG: Record<StickerColor, string> = {
  yellow: 'bg-sticker-yellow',
  mint: 'bg-sticker-mint',
  sky: 'bg-sticker-sky',
  lilac: 'bg-sticker-lilac',
  peach: 'bg-sticker-peach',
};

export const CATEGORY_BADGE_BG: Record<string, string> = {
  games: 'bg-sticker-sky',
  publishables: 'bg-sticker-lilac',
};

export function getCategoryBadgeBg(category: string, fallbackColor?: StickerColor): string {
  if (CATEGORY_BADGE_BG[category]) {
    return CATEGORY_BADGE_BG[category];
  }
  return fallbackColor ? STICKER_BG[fallbackColor] ?? 'bg-sticker-yellow' : 'bg-sticker-yellow';
}
