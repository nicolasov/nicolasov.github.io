/** Las disciplinas con las que se puede etiquetar un caso. */
export const disciplines = {
  product: { label: "Producto" },
  automation: { label: "Automatización" },
  web: { label: "Web" },
  branding: { label: "Diseño y marca" },
} as const;

export type Discipline = keyof typeof disciplines;
export const disciplineKeys = Object.keys(disciplines) as [Discipline, ...Discipline[]];
