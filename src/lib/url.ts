/**
 * Prepends Astro's configured BASE_URL to internal routes so links work
 * seamlessly on GitHub Pages subpath deployments (e.g. /portfolio-creative/).
 */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}
