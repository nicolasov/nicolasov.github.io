import type { Lang } from "@/i18n/ui";

/** Las disciplinas con las que se puede etiquetar un caso, en los dos idiomas. */
export const disciplines = {
  product: { es: "Producto", en: "Product" },
  automation: { es: "Automatización", en: "Automation" },
  web: { es: "Web", en: "Web" },
  branding: { es: "Diseño y marca", en: "Design and branding" },
} as const satisfies Record<string, Record<Lang, string>>;

export type Discipline = keyof typeof disciplines;
export const disciplineKeys = Object.keys(disciplines) as [Discipline, ...Discipline[]];
