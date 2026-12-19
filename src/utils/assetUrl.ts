/**
 * Resolves a public asset path relative to Vite's configured `base`
 * so assets load correctly on both localhost (`/`) and GitHub Pages (`/mahi/`).
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
}
