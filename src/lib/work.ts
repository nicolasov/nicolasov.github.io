import { getCollection, type CollectionEntry } from "astro:content";
import { disciplines, type Discipline } from "@/config/work";
import { localize, type Lang } from "@/i18n/ui";

type Entry = CollectionEntry<"work"> | CollectionEntry<"workEn">;

/** Un caso ya armado en un idioma: los datos en español con la traducción encima. */
export interface Work {
  id: string;
  lang: Lang;
  data: CollectionEntry<"work">["data"];
  /** La entrada cuyo cuerpo se muestra: la traducción si existe. */
  body: Entry;
  /** `false` cuando se pidió inglés y el caso todavía no tiene traducción. */
  translated: boolean;
}

export const workHref = (work: Work) => localize(`/work/${work.id}/`, work.lang);
export const disciplineLabel = (key: Discipline, lang: Lang) => disciplines[key][lang];

/** Casos publicados, por `order`, en el idioma pedido. Los borradores sólo se ven en desarrollo. */
export async function getWork(lang: Lang): Promise<Work[]> {
  const work = await getCollection("work", ({ data }) => import.meta.env.DEV || !data.draft);
  const english = lang === "en" ? await getCollection("workEn") : [];
  return work
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => {
      const en = english.find((item) => item.id === entry.id);
      if (!en)
        return { id: entry.id, lang, data: entry.data, body: entry, translated: lang === "es" };
      const { stillsAlt, ...texts } = en.data;
      const defined = Object.fromEntries(
        Object.entries(texts).filter(([, value]) => value !== undefined),
      );
      const stills = entry.data.stills.map((still, i) => ({
        ...still,
        alt: stillsAlt?.[i] ?? still.alt,
      }));
      return {
        id: entry.id,
        lang,
        data: { ...entry.data, ...defined, stills },
        body: en,
        translated: true,
      };
    });
}

/** El caso siguiente, con vuelta al principio. */
export const nextWork = (work: Work[], current: Work) => {
  const index = work.findIndex((item) => item.id === current.id);
  return work[(index + 1) % work.length];
};

/** Un nombre único por caso, compartido entre la tarjeta y la portada. */
export const transitionName = (work: Work) => `work-${work.id}`;
