/** Base path without trailing slash ('' at root, '/ctfhq' on a project subpath). */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Prefix a root-relative path with Astro's configured base path. */
export function withBase(path: string): string {
  const clean = path.replace(/^\/+/, '');
  if (!clean) return BASE ? `${BASE}/` : '/';
  return BASE ? `${BASE}/${clean}` : `/${clean}`;
}

/** Strip trailing slashes for consistent route comparison (preserving '/' for root). */
export function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}
