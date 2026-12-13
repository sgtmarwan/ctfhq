import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TRACE } from './data/trace';

// One MDX file per entry in src/content/writeups. The file name is the URL: heap-feng-shui.mdx is /writeups/heap-feng-shui.
const writeups = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/writeups' }),
  schema: z.object({
    kind: z.enum(['writeup', 'advisory', 'note']),
    title: z.string(),
    dek: z.string(),
    date: z.coerce.date(),
    // Links the writeup to a trace group; the trace page lists entries under their period.
    trace: z
      .string()
      .refine((id) => TRACE.some((group) => group.id === id), { message: 'unknown trace id' })
      .optional(),
    // Header facts, in order: { ctf: 'defcon quals', category: 'pwn', status: 'pwned' }
    facts: z.record(z.string(), z.string()).optional(),
    // Exploit / solve chronology, rendered with <Timeline events={frontmatter.timeline} /> in the body.
    timeline: z
      .array(
        z.object({
          time: z.string(),
          text: z.string(),
          delta: z.string().optional(),
          tag: z.string().optional(),
          resolved: z.boolean().optional()
        })
      )
      .optional()
  })
});

export const collections = { writeups };
