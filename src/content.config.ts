import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const models = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/models' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),                 // one sentence shown under the title and in the catalogue
    procedure: z.string(),               // what it trains, in plain words
    specialties: z.array(z.string()),
    audience: z.string(),
    printMethod: z.enum(['FDM', 'Resin', 'FDM, resin optional', 'To be confirmed']),
    status: z.enum(['published', 'prototype']).default('published'),
    draft: z.boolean().default(false),   // true hides the model from the site
    order: z.number().default(100),
    version: z.string(),
    updated: z.coerce.date(),
    authors: z.array(z.string()),
    largestPart: z.object({ name: z.string(), mm: z.tuple([z.number(), z.number(), z.number()]) }),
    printerBed: z.string(),              // plain-language note on printer size
    cost: z.object({
      printed: z.string(),               // material and cost of printed parts
      perLearner: z.string().optional(),
      other: z.array(z.object({ item: z.string(), note: z.string() })).default([]),
    }),
    downloads: z.array(z.object({
      label: z.string(),
      host: z.enum(['site', 'github', 'drive', 'thingiverse', 'nih3d', 'other']),
      tag: z.string().optional(),        // GitHub release tag, for host: github
      file: z.string().optional(),       // file name in /public/downloads (host: site) or in the release (host: github)
      url: z.string().url().optional(),  // for every other host
      size: z.string().optional(),
      note: z.string().optional(),
    })),
    glb: z.string().optional(),          // 3D preview in /public/models
    cameraOrbit: z.string().optional(),  // starting view of the 3D preview, e.g. "-50deg 62deg auto"
    cameraOrbit: z.string().optional(),  // starting view of the 3D preview, e.g. "-50deg 62deg auto"
    image: z.string(),                   // catalogue and header image in /public/images/models
    imageAlt: z.string(),
    gallery: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string() })).default([]),
    source: z.object({ title: z.string(), url: z.string().url(), by: z.string(), licence: z.string() }).optional(),
    citation: z.string().optional(),     // overrides the default "how to cite" text
    bibtex: z.string().optional(),
    todo: z.array(z.string()).default([]), // open questions; not shown on the site
  }),
});

export const collections = { models };
