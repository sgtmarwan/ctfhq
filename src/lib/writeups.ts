import { getCollection, type CollectionEntry } from 'astro:content';
import { withBase } from '@lib/paths';

export type Writeup = CollectionEntry<'writeups'>;
export type WriteupKind = Writeup['data']['kind'];
export type TimelineEvent = NonNullable<Writeup['data']['timeline']>[number];

export const KINDS: Record<WriteupKind, { one: string; many: string }> = {
  writeup: { one: 'writeup', many: 'writeups' },
  advisory: { one: 'advisory', many: 'advisories' },
  note: { one: 'note', many: 'notes' }
};

/** Every writeup entry, newest first. */
export async function getWriteups(): Promise<Writeup[]> {
  const entries = await getCollection('writeups');
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function writeupHref(entry: Writeup): string {
  return withBase(`/writeups/${entry.id}`);
}

/** Reading time at 180 words a minute, counting the prose of the raw MDX body and not its imports or component tags. */
export function readingTime(body = ''): string {
  const prose = body.replace(/^import .*$/gm, '').replace(/<[^>]+>/g, '');
  const words = prose.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 180))} min`;
}
