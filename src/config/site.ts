/** Datos del sitio. Lo que está [entre corchetes] o dice "tu-" es un placeholder. */
export const siteConfig = {
  name: "Nicolás Oliva Vélez",
  /** La línea bajo el nombre en el encabezado. */
  role: "Diseñador gráfico",
  tagline: "Portfolio",
  title: "Nicolás Oliva Vélez — Portfolio",
  description: "Portfolio personal de Nicolás Oliva Vélez: trabajos, casos y contacto.",
  siteUrl: "https://nicolasov.github.io",
  language: "es",
  locale: "es_AR",
  socialImage: "/og-image.png",
  email: "nicolasolivavelez@gmail.com",
  /** El botón del encabezado. */
  action: { label: "Escribime", href: "/contact/" },
  socials: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/nicolasolivavelez" }],
};

/** La frase de presentación de la portada. */
export const intro = "[Tu frase de presentación: qué hacés y para quién]";

export interface NavLink {
  label: string;
  href: string;
}

export const navigation: NavLink[] = [
  { label: "Trabajos", href: "/#work" },
  { label: "Contacto", href: "/contact/" },
];
