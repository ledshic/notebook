import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

import { categories } from './categories';

const schema = z.object({
  category: z.enum(categories),
  title: z.string(),
  topic: z.string(),
  description: z.string(),
  order: z.number().int().nonnegative().default(100),
});

const notes = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/notes' }), schema });
const notesEn = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/notes-en' }), schema });

const jottingSchema = z.object({ date: z.iso.date() });
const jottings = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/jottings' }), schema: jottingSchema });
const jottingsEn = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/jottings-en' }), schema: jottingSchema });

const livingSchema = z.object({
  title: z.string(),
  description: z.string(),
  updated: z.iso.date(),
});
const living = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/living' }), schema: livingSchema });
const livingEn = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/living-en' }), schema: livingSchema });

export const collections = { notes, notesEn, jottings, jottingsEn, living, livingEn };
