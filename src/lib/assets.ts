import type { ImageMetadata } from 'astro';

const profileModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/profile/**/*.{png,jpg,jpeg,webp,avif,gif}',
  { eager: true }
);

const artworkModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/artworks/**/*.{png,jpg,jpeg,webp,avif,gif}',
  { eager: true }
);

const projectModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/projects/**/*.{png,jpg,jpeg,webp,avif,gif}',
  { eager: true }
);

/**
 * Resolves an image filename or relative path from src/assets/projects/ or src/assets/artworks/.
 * When `projectSlug` is provided, checks `src/assets/projects/<projectSlug>/<filename>` first,
 * then falls back to `src/assets/projects/<filename>` and `src/assets/artworks/<filename>`.
 */
export function resolveAsset(
  filename: string | null | undefined,
  projectSlug?: string
): ImageMetadata | null {
  if (!filename) return null;

  const clean = filename.replace(/^\/+/, '');

  if (projectSlug) {
    const slugKey = `/src/assets/projects/${projectSlug}/${clean}`;
    if (projectModules[slugKey]) {
      return projectModules[slugKey].default;
    }
  }

  const profileKey = `/src/assets/profile/${clean}`;
  if (profileModules[profileKey]) {
    return profileModules[profileKey].default;
  }

  const projectKey = `/src/assets/projects/${clean}`;
  if (projectModules[projectKey]) {
    return projectModules[projectKey].default;
  }

  const artworkKey = `/src/assets/artworks/${clean}`;
  if (artworkModules[artworkKey]) {
    return artworkModules[artworkKey].default;
  }

  return null;
}
