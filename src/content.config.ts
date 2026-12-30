import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
export const collections = {
  rezepte: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/rezepte' }),
    schema: z.object({
      titel: z.string(), beschreibung: z.string(),
      minuten: z.number(), portionen: z.number(),
      preis: z.number().optional(), kategorie: z.string(),
      bild: z.string().optional(), datum: z.coerce.date(),
      vegetarisch: z.boolean().default(false),
      zutaten: z.array(z.string()),
    }),
  }),
};
