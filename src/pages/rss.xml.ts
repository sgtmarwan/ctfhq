import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '@data/site';
import { KINDS, getWriteups, writeupHref } from '@lib/writeups';

export async function GET(context: APIContext) {
  const writeups = await getWriteups();
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? context.url,
    trailingSlash: false,
    items: writeups.map((entry) => ({
      title: entry.data.title,
      description: entry.data.dek,
      pubDate: entry.data.date,
      link: writeupHref(entry),
      categories: [KINDS[entry.data.kind].one]
    }))
  });
}
