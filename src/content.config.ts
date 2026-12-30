import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const title = z.string().min(1);
const summary = z.string().min(1);
const collection = (name: string) =>
  glob({ pattern: '*.md', base: `./src/content/${name}` });

export const collections = {
  work: defineCollection({
    loader: collection('work'),
    schema: z.object({
      title,
      summary,
      domain: title,
      description: z.string().min(70).max(170),
      focus: z.array(title).min(2).max(4),
      order: z.number().int().positive(),
      published: z.boolean(),
    }),
  }),
  writing: defineCollection({
    loader: collection('writing'),
    schema: z.object({
      title,
      summary,
      topic: title,
      date: z.iso.date(),
      url: z.url({ protocol: /^https$/ }),
      published: z.boolean(),
    }),
  }),
  career: defineCollection({
    loader: collection('career'),
    schema: z.object({ title, summary, period: title }),
  }),
};
