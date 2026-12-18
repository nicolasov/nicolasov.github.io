import type { Lang } from "@/i18n/ui";

/**
 * Recomendaciones de LinkedIn, copiadas a mano con permiso de quien las escribió.
 * LinkedIn no permite traerlas de forma automática. Mientras la lista esté vacía, la sección no se muestra.
 */
export interface Recommendation {
  name: string;
  role: Record<Lang, string>;
  text: Record<Lang, string>;
}

export const recommendations: Recommendation[] = [];
