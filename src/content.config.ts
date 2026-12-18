import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { disciplineKeys } from "@/config/work";

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Usá un color hexadecimal de seis dígitos");

/** Una carpeta por caso: `index.md`, la portada y las imágenes que liste. */
const work = defineCollection({
  loader: glob({
    base: "./src/content/work",
    pattern: "*/index.md",
    /* El nombre de la carpeta es el id y la URL. */
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ""),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(24),
      headline: z.string().max(60),
      summary: z.string().min(40).max(240),
      disciplines: z.array(z.enum(disciplineKeys)).min(1),
      sector: z.string().optional(),
      year: z.number().int().optional(),
      location: z.string().optional(),
      /** El color propio del caso. */
      color: hex,
      /** El texto sobre `color`: claro u oscuro. */
      /** Ya no se usa: el texto se elige solo según el contraste con el color. */
      ink: z.enum(["light", "dark"]).optional(),
      cover: image(),
      coverAlt: z.string(),
      stills: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      results: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .max(4)
        .default([]),
      testimonial: z.object({ quote: z.string(), name: z.string(), role: z.string() }).optional(),
      credits: z.array(z.object({ role: z.string(), name: z.string() })).default([]),
      website: z.string().optional(),
      /** Orden en la grilla y en "siguiente caso": el más bajo va primero. */
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

/**
 * La versión en inglés de un caso: `index.en.md` en la misma carpeta. Sólo lleva
 * los textos; imágenes, color, año y disciplinas salen de `index.md`. Lo que
 * falte se muestra en español.
 */
const workEn = defineCollection({
  loader: glob({
    base: "./src/content/work",
    pattern: "*/index.en.md",
    generateId: ({ entry }) => entry.replace(/\/index\.en\.md$/, ""),
  }),
  schema: z.object({
    headline: z.string().max(60).optional(),
    summary: z.string().min(40).max(240).optional(),
    sector: z.string().optional(),
    location: z.string().optional(),
    coverAlt: z.string().optional(),
    /** Los textos alternativos de `stills`, en el mismo orden. */
    stillsAlt: z.array(z.string()).optional(),
    results: z
      .array(z.object({ value: z.string(), label: z.string() }))
      .max(4)
      .optional(),
    testimonial: z.object({ quote: z.string(), name: z.string(), role: z.string() }).optional(),
    credits: z.array(z.object({ role: z.string(), name: z.string() })).optional(),
  }),
});

export const collections = { work, workEn };
