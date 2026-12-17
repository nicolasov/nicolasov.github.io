import { getCollection, type CollectionEntry } from "astro:content";
import { disciplines, type Discipline } from "@/config/work";

export type Work = CollectionEntry<"work">;

export const workHref = (work: Work) => `/work/${work.id}/`;
export const disciplineLabel = (key: Discipline) => disciplines[key].label;

/** Casos publicados, por `order`. Los borradores solo se ven en desarrollo. */
export async function getWork() {
  const work = await getCollection("work", ({ data }) => import.meta.env.DEV || !data.draft);
  return work.sort((a, b) => a.data.order - b.data.order);
}

/** El caso siguiente, con vuelta al principio. */
export const nextWork = (work: Work[], current: Work) => {
  const index = work.findIndex((item) => item.id === current.id);
  return work[(index + 1) % work.length];
};

/** Un nombre único por caso, compartido entre la tarjeta y la portada. */
export const transitionName = (work: Work) => `work-${work.id}`;
