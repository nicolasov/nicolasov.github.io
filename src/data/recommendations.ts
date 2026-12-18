import type { Lang } from "@/i18n/ui";

/**
 * Recomendaciones de LinkedIn, copiadas a mano desde el perfil (2026-12-18), con correcciones mínimas de tipeo.
 * Antes de publicar, avisar a cada autor.
 * LinkedIn no permite traerlas de forma automática. Mientras la lista esté vacía, la sección no se muestra.
 */
export interface Recommendation {
  name: string;
  role: Record<Lang, string>;
  text: Record<Lang, string>;
}

export const recommendations: Recommendation[] = [
  {
    name: "Ignacio Gómez",
    role: { es: "Trabajamos en el mismo equipo", en: "We worked on the same team" },
    text: {
      es: "Nicolás es un excelente profesional destacado en el diseño y creación de aplicaciones. Trabajé con él en diferentes proyectos y su capacidad para entender y materializar nuestras necesidades y requisitos fue impresionante. Además de entregar un producto final de excelente calidad, mantuvo una comunicación clara y constante durante todo el proceso de diseño y desarrollo, asegurándose de que estuviéramos satisfechos con cada etapa del proyecto. Su profesionalismo, habilidades técnicas y creativas, junto con su atención a los detalles, lo hacen un colaborador muy valioso para cualquier equipo. Sin duda, consideraré trabajar con Nicolás nuevamente en el futuro.",
      en: "Nicolás is an excellent professional who stands out in designing and building applications. I worked with him on several projects, and his ability to understand and bring our needs and requirements to life was impressive. Besides delivering a final product of excellent quality, he kept clear and constant communication throughout the design and development process, making sure we were satisfied with every stage of the project. His professionalism, technical and creative skills, and attention to detail make him a very valuable collaborator for any team. I will certainly consider working with Nicolás again in the future.",
    },
  },
  {
    name: "Milton Nieves",
    role: { es: "Fue mi jefe directo", en: "Managed me directly" },
    text: {
      es: "Trabajar con Nicolás siempre fue un placer. Trabajamos juntos en dos empresas y proyectos distintos. Nicolás es profesional, trabajador, sumamente creativo y tiene un talento especial para llevar sus conceptos al siguiente nivel. Su aptitud para el diseño, la publicidad y el desarrollo de marketing es admirable. También tiene muy buenas habilidades de marketing online y entiende el proceso de negocio en su conjunto. Si estás pensando en trabajar con Nicolás, no lo dudes: no solo te va a ayudar a comunicar tu mensaje, se va a asegurar de que llegue a tu público de una forma nueva y atractiva que no van a olvidar.",
      en: "Working with Nicolás has always been a pleasure. We have worked together at two different companies and projects. Nicolás is professional, hard-working, utterly creative and has a flair for pushing his concepts to the next level. His aptitude for design, advertising and marketing development is something to admire. He also has very good online marketing skills and understands the overall business process. If you are considering working with Nicolás, do not hesitate: he will not only help you communicate your message, he will make sure it engages your audience in a new and exciting way that they won't forget.",
    },
  },
  {
    name: "Soledad Moll",
    role: {
      es: "Trabajamos desde empresas distintas",
      en: "We worked together from different companies",
    },
    text: {
      es: "Nicolás es un profesional responsable y comprometido. Tiene una gran capacidad creativa y sabe manejar muy bien la presión laboral. Es un placer trabajar con él y lo recomiendo ampliamente.",
      en: "Nicolás is a responsible and committed professional. He has great creative ability and handles work pressure very well. It is a pleasure to work with him and I highly recommend him.",
    },
  },
  {
    name: "Blanca Orive",
    role: { es: "Trabajamos en el mismo equipo", en: "We worked on the same team" },
    text: {
      es: "Nico es una persona muy proactiva y comprometida con su trabajo. Siempre tiene una disposición positiva a trabajar en equipo y cumplir con los requisitos de cada proyecto y cliente.",
      en: "Nico is very proactive and committed to his work. He always has a positive attitude toward teamwork and meeting the requirements of each project and client.",
    },
  },
  {
    name: "Ezequiel De Maria",
    role: {
      es: "Trabajamos juntos; tenía un puesto superior",
      en: "Worked with me in a senior role",
    },
    text: {
      es: "Nicolás es una persona comprometida en resolver los problemas que se le presentan. Un curioso que investiga todo lo que no sabe y busca siempre mejorarse. Es altamente recomendable para formar parte de un equipo de trabajo.",
      en: "Nicolás is committed to solving the problems he faces. A curious person who researches everything he doesn't know and always seeks to improve. Highly recommended as part of any team.",
    },
  },
  {
    name: "Juan Manuel Rodríguez",
    role: {
      es: "Trabajamos juntos; tenía un puesto superior",
      en: "Worked with me in a senior role",
    },
    text: {
      es: "Nicolás es un entusiasta del aprendizaje y muy responsable en su trabajo, además de un excelente trato interpersonal. Una persona confiable.",
      en: "Nicolás is enthusiastic about learning and very responsible in his work, with excellent interpersonal skills. A reliable person.",
    },
  },
  {
    name: "Diego Gentilezza",
    role: { es: "Trabajamos en el mismo equipo", en: "We worked on the same team" },
    text: {
      es: "Excelente persona a nivel social y profesional. Dotado de talento y predisposición a crecer.",
      en: "An excellent person, socially and professionally. Talented and eager to grow.",
    },
  },
  {
    name: "Sebastián Guzmán",
    role: { es: "Estudiamos juntos", en: "We studied together" },
    text: {
      es: "Nicolás es un estudiante aplicado que aporta creatividad a los proyectos. Muy buen compañero y persona.",
      en: "Nicolás is a dedicated student who brings creativity to projects. A great classmate and person.",
    },
  },
];
