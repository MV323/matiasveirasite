import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    tag: z.string(),
    readTime: z.string(),
    lang: z.enum(['en', 'es', 'de']),
    featured: z.boolean().optional().default(false),
  }),
});

export const collections = { blog };
