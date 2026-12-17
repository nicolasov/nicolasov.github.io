/** Datos del sitio. Lo que está [entre corchetes] o dice "tu-" es un placeholder. */
export const siteConfig = {
  name: "Nicolas Oliva Velez",
  tagline: "Portfolio",
  title: "Nicolas Oliva Velez — Portfolio",
  description: "Portfolio personal de Nicolas Oliva Velez: trabajos, casos y contacto.",
  siteUrl: "https://nicolasov.github.io",
  language: "es",
  locale: "es_AR",
  socialImage: "/og-image.png",
  /** Placeholder: reemplazar por el mail real. */
  email: "tu-email@example.com",
  /** El botón del encabezado. */
  action: { label: "Escribime", href: "/contact/" },
  /** Los perfiles con "#" son placeholders. */
  socials: [
    { label: "GitHub", href: "https://github.com/nicolasov" },
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
  ],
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
