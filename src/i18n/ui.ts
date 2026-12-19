/** Idiomas del sitio: español en la raíz y su traducción bajo /en/. */
export const languages = { es: "Español", en: "English" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "es";

/** Todos los textos fijos de la interfaz, en los dos idiomas. */
export const ui = {
  es: {
    htmlLang: "es",
    ogLocale: "es_AR",
    role: "AI Automation Consultant\nUX/UI & Art Director",
    title: "Nicolás Oliva Vélez — Portfolio",
    description: "Portfolio personal de Nicolás Oliva Vélez: trabajos, casos y contacto.",
    intro:
      "La IA me da velocidad y alcance, y más de 20 años de profesión me dan criterio y estética.",
    navWork: "Trabajos",
    navCv: "CV",
    navContact: "Contacto",
    action: "Escribime",
    home: "inicio",
    mainNav: "Principal",
    menu: "Menú",
    closeMenu: "Cerrar menú",
    skip: "Ir al contenido",
    backToTop: "Volver arriba",
    workSection: "Trabajos",
    recommendations: "Algunas de mis recomendaciones en LinkedIn",
    contactTitle: "Contacto",
    cvTitle: "Currículum",
    cvDescription: "Currículum de Nicolás Oliva Vélez: experiencia, formación e idiomas.",
    cvLinkedin: "Ver perfil en LinkedIn",
    contactHeading: "Hablemos.",
    contactLead:
      "Quiero aportar lo que aprendí en más de 20 años a un equipo con ganas de hacer las cosas bien. Si buscás a alguien así, me gustaría que me contactes para conversar.",
    contactDescription: "Escribile a Nicolás Oliva Vélez.",
    allWork: "Todos los trabajos",
    factProject: "Proyecto",
    factSector: "Sector",
    factLocation: "Lugar",
    factDisciplines: "Disciplinas",
    visitSite: "Ver el sitio",
    story: "El caso",
    gallery: "Galería",
    results: "Resultados",
    credits: "Créditos",
    nextCase: "Siguiente caso",
    switchTo: "Read in English",
    cookiesText: "Uso cookies de Google Analytics para saber cuánta gente visita el sitio.",
    cookiesAccept: "Aceptar",
    cookiesReject: "Rechazar",
  },
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    role: "AI Automation Consultant\nUX/UI & Art Director",
    title: "Nicolás Oliva Vélez — Portfolio",
    description: "Personal portfolio of Nicolás Oliva Vélez: work, case studies and contact.",
    intro:
      "AI gives me speed and reach, and 20+ years in the profession give me judgment and aesthetics.",
    navWork: "Work",
    navCv: "CV",
    navContact: "Contact",
    action: "Get in touch",
    home: "home",
    mainNav: "Main",
    menu: "Menu",
    closeMenu: "Close menu",
    skip: "Skip to content",
    backToTop: "Back to top",
    workSection: "Work",
    recommendations: "Some of my recommendations on LinkedIn",
    contactTitle: "Contact",
    cvTitle: "Résumé",
    cvDescription: "Résumé of Nicolás Oliva Vélez: experience, education and languages.",
    cvLinkedin: "View LinkedIn profile",
    contactHeading: "Let's talk.",
    contactLead:
      "I want to bring what I have learned over 20+ years to a team that cares about doing things well. If you are looking for someone like that, I would like you to get in touch so we can talk.",
    contactDescription: "Get in touch with Nicolás Oliva Vélez.",
    allWork: "All work",
    factProject: "Project",
    factSector: "Sector",
    factLocation: "Location",
    factDisciplines: "Disciplines",
    visitSite: "Visit the site",
    story: "The story",
    gallery: "Gallery",
    results: "Results",
    credits: "Credits",
    nextCase: "Next project",
    switchTo: "Leer en español",
    cookiesText: "I use Google Analytics cookies to see how many people visit the site.",
    cookiesAccept: "Accept",
    cookiesReject: "Decline",
  },
} as const;

export const t = (lang: Lang) => ui[lang];

/** El idioma de una URL: /en/… es inglés; el resto, español. */
export const getLang = (url: URL): Lang => (/^\/en(\/|$)/.test(url.pathname) ? "en" : "es");

/** Una ruta interna en el idioma pedido: "/contact/" → "/en/contact/". */
export const localize = (path: string, lang: Lang) =>
  lang === defaultLang ? path : `/${lang}${path}`;

/** La misma página en el otro idioma. */
export const alternatePath = (url: URL) => {
  const lang = getLang(url);
  const bare = lang === "en" ? url.pathname.replace(/^\/en/, "") || "/" : url.pathname;
  return {
    lang: lang === "es" ? ("en" as Lang) : ("es" as Lang),
    path: localize(bare, lang === "es" ? "en" : "es"),
    bare,
  };
};

export const navigation = (lang: Lang) => [
  { label: t(lang).navWork, href: `${localize("/", lang)}#work` },
  { label: t(lang).navCv, href: localize("/cv/", lang) },
  { label: t(lang).navContact, href: localize("/contact/", lang) },
];
