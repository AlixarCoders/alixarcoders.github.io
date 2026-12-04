import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
    schema: z.object({
        title: z.string(),
        date: z.coerce.string().optional().default('2026-01-01'),
        description: z.string(),
        category: z.string(),
        image: z.string().optional(),
    }),
});

export const collections = { blog };