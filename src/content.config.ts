import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every entry is a markdown file with typed frontmatter. A bad field fails the build,
// so the site can't silently rot. Relations use slugs (the filename without .md).
const base = {
  title: z.string(),
  summary: z.string().max(300),
  date: z.coerce.date(), // publication date; for valuations, the as-of date
  draft: z.boolean().default(false), // drafts are never built
  tags: z.array(z.string()).default([]),
  dateLabel: z.string().optional(), // overrides the shown date, e.g. 'May 2026' or 'In progress'
  link: z.string().url().optional(), // external paper or repo
  linkLabel: z.string().optional(),
};
const md = (dir: string) => glob({ pattern: '**/*.md', base: `./src/content/${dir}` });

export const collections = {
  companies: defineCollection({
    loader: md('companies'),
    schema: z.object({ ...base, ticker: z.string().optional(), sector: z.string().optional(), geography: z.string().optional(), facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]) }),
  }),
  sectors: defineCollection({ loader: md('sectors'), schema: z.object({ ...base }) }),
  cases: defineCollection({
    loader: md('cases'),
    schema: z.object({
      ...base,
      kind: z.enum(['historical', 'live']),
      subject: z.string().optional(), // display name of the company studied
      company: z.string().optional(), // slug, only if a companies/ entry exists
      sector: z.string().optional(),
      outcome: z.string().optional(),
      metric: z.string().optional(),
      insight: z.string().optional(), // one-line pull quote
    }),
  }),
  valuations: defineCollection({
    loader: md('valuations'),
    schema: z.object({
      ...base,
      company: z.string(), // slug of a companies/ entry
      method: z.enum(['DCF', 'Trading comps', 'Precedent transactions', 'SOTP', 'LBO', 'Other']),
      version: z.number().int().default(1),
      currency: z.string(),
      fairValue: z.number().optional(), // per share
      price: z.number().optional(), // price on the as-of date
      model: z.string().optional(), // e.g. /models/walmart-dcf-v1.xlsx
    }),
  }),
  research: defineCollection({
    loader: md('research'),
    schema: z.object({ ...base, kind: z.enum(['memo', 'paper', 'pe-report', 'note', 'project']), company: z.string().optional(), sector: z.string().optional() }),
  }),
};
