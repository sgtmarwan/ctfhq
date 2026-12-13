import { withBase } from '@lib/paths';

/** The schema.org id of the site's Person node. Layout emits the node; a writeup's TechArticle names it as author. */
export function personId(site: URL): string {
  return `${new URL(withBase('/'), site).href}#person`;
}
