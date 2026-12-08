// Content collections configuration - Astro v6+
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articlesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    fundamentalValue: z.string(),
    fundamentalValueNumber: z.number(),
    order: z.number().int().min(1).max(5),
    readingTime: z.string(),
    coverAlt: z.string(),
    imageCaption: z.string().optional(),
    imageCreator: z.string().optional(),
    imageDate: z.string().optional(),
    imageLicense: z.string().optional(),
    imageSource: z.string().optional(),
    imageLicenseUrl: z.string().optional(),
    imageOriginalDimensions: z.string().optional(),
  }),
});

export const collections = {
  articles: articlesCollection,
};
