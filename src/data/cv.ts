import type { Lang } from "@/i18n/ui";

/**
 * Currículum. Fuente: `work/profile/perfil-profesional.md` y la bio aprobada de nicOS.
 * Se cambia allá primero y después se copia acá.
 */
interface Job {
  company: string;
  dates: string;
  roles: string;
  text?: string;
}

interface Study {
  school: string;
  title: string;
  dates: string;
}

interface Cv {
  summary: string;
  experienceTitle: string;
  experience: Job[];
  educationTitle: string;
  education: Study[];
  skillsTitle: string;
  skills: string[];
  languagesTitle: string;
  languages: string[];
  toolsTitle: string;
  tools: string[];
}

export const cv: Record<Lang, Cv> = {
  es: {
    summary:
      "Soy diseñador gráfico y tengo más de 20 años de experiencia en desarrollo de productos digitales, marketing digital, contenido para redes sociales, fotografía y video. A lo largo de ese recorrido desarrollé mi propio estudio creativo y tecnológico y, en los últimos años, amplié mi trabajo hacia la automatización con IA y la integración entre herramientas.",
    experienceTitle: "Experiencia",
    experience: [
      {
        company: "Estudio creativo y tecnológico propio",
        dates: "1999 – hoy",
        roles: "Fundador",
        text: "Productos digitales y soluciones que combinan diseño, desarrollo y automatización con IA. Diseño y coordino agentes y asistentes, automatizo procesos con n8n y Python e integro herramientas como Google, Meta, GitHub, Mercado Libre y Airtable.",
      },
      {
        company: "Logan",
        dates: "2013 – 2021",
        roles:
          "Director de arte · Líder de equipo · Investigación y diseño UX/UI · Diseñador gráfico",
      },
      {
        company: "PMP.BID, a Logan company",
        dates: "2020 – 2021",
        roles: "Director de arte · Diseñador gráfico",
      },
      {
        company: "Convoy Mobile",
        dates: "2012 – 2013",
        roles: "Diseñador UX/UI · Diseñador gráfico · Desarrollador front-end",
      },
      {
        company: "Vostu",
        dates: "2010 – 2012",
        roles: "Director de arte · Diseñador UX/UI · Desarrollador front-end",
        text: "Videojuegos sociales con más de 50 millones de jugadores en Brasil.",
      },
      {
        company: "McCann Worldgroup · MRM Worldwide",
        dates: "2009 – 2010",
        roles: "Diseñador UX/UI · Desarrollador front-end",
      },
      {
        company: "inTacto Digital Agency",
        dates: "2005 – 2009",
        roles: "Diseñador UX/UI Sr. · Desarrollador front-end Sr.",
      },
    ],
    educationTitle: "Formación",
    education: [
      {
        school: "Universidad Abierta Interamericana",
        title: "Licenciatura en Diseño Gráfico",
        dates: "2003 – 2007",
      },
      { school: "Coderhouse", title: "Diseño UX/UI", dates: "2019 – 2020" },
      { school: "ESEADE", title: "Marketing digital", dates: "2011" },
      {
        school: "Escuela Da Vinci",
        title: "Desarrollo web · WordPress · After Effects",
        dates: "2008 – 2010",
      },
      {
        school: "Escuela de Fotografía Maestro Quinquela",
        title: "Fotografía profesional",
        dates: "2000 – 2002",
      },
    ],
    skillsTitle: "Lo que hago",
    skills: [
      "Dirección de arte y liderazgo de equipos creativos",
      "Automatización de procesos e integración de herramientas por API",
      "Diseño y coordinación de agentes de IA",
      "Investigación y diseño UX/UI",
      "Identidad de marca y sistemas visuales",
      "Sitios web con Astro, Next.js, React, WordPress y Webflow",
      "Edición de video y fotografía",
    ],
    languagesTitle: "Idiomas",
    languages: ["Español (nativo)", "Inglés (intermedio)", "Portugués (intermedio)"],
    toolsTitle: "Skills",
    tools: [
      "UX/UI",
      "Dirección de arte",
      "Identidad de marca",
      "Sistemas visuales",
      "Diseño gráfico",
      "Desarrollo front-end",
      "Automatización con IA",
      "Agentes y asistentes de IA",
      "Integración de APIs",
      "Marketing online",
      "Contenido para redes sociales",
      "Fotografía",
      "Video",
      "Astro",
      "Next.js",
      "React",
      "GSAP",
      "Motion",
      "Three.js",
      "WordPress",
      "Webflow",
      "Python",
      "n8n",
      "Claude",
      "OpenAI",
      "Google",
      "Meta",
      "WhatsApp",
      "Instagram",
      "GitHub",
      "Mercado Libre",
      "Airtable",
      "Photoshop",
      "Illustrator",
      "InDesign",
      "Lightroom",
      "Premiere",
      "After Effects",
      "Figma",
      "Canva",
      "CapCut",
    ],
  },
  en: {
    summary:
      "I'm a graphic designer with more than 20 years of experience in digital product development, digital marketing, social media content, photography and video. Along the way I built my own creative and technology studio and, in recent years, expanded my work into AI automation and tool integration.",
    experienceTitle: "Experience",
    experience: [
      {
        company: "Own creative and technology studio",
        dates: "1999 – present",
        roles: "Founder",
        text: "Digital products and solutions that combine design, development and AI automation. I design and coordinate agents and assistants, automate processes with n8n and Python, and integrate tools such as Google, Meta, GitHub, Mercado Libre and Airtable.",
      },
      {
        company: "Logan",
        dates: "2013 – 2021",
        roles: "Art Director · Team Leader · UX/UI Research and Design · Graphic Designer",
      },
      {
        company: "PMP.BID, a Logan company",
        dates: "2020 – 2021",
        roles: "Art Director · Graphic Designer",
      },
      {
        company: "Convoy Mobile",
        dates: "2012 – 2013",
        roles: "UX/UI Designer · Graphic Designer · Front-End Developer",
      },
      {
        company: "Vostu",
        dates: "2010 – 2012",
        roles: "Art Director · UX/UI Designer · Front-End Developer",
        text: "Social games with more than 50 million players in Brazil.",
      },
      {
        company: "McCann Worldgroup · MRM Worldwide",
        dates: "2009 – 2010",
        roles: "UX/UI Designer · Front-End Developer",
      },
      {
        company: "inTacto Digital Agency",
        dates: "2005 – 2009",
        roles: "Sr. UX/UI Designer · Sr. Front-End Developer",
      },
    ],
    educationTitle: "Education",
    education: [
      {
        school: "Universidad Abierta Interamericana",
        title: "Bachelor's degree in Graphic Design",
        dates: "2003 – 2007",
      },
      { school: "Coderhouse", title: "UX/UI Design", dates: "2019 – 2020" },
      { school: "ESEADE", title: "Digital marketing", dates: "2011" },
      {
        school: "Escuela Da Vinci",
        title: "Web development · WordPress · After Effects",
        dates: "2008 – 2010",
      },
      {
        school: "Escuela de Fotografía Maestro Quinquela",
        title: "Professional photography",
        dates: "2000 – 2002",
      },
    ],
    skillsTitle: "What I do",
    skills: [
      "Art direction and creative team leadership",
      "Process automation and API tool integration",
      "AI agent design and coordination",
      "UX/UI research and design",
      "Brand identity and visual systems",
      "Websites with Astro, Next.js, React, WordPress and Webflow",
      "Video editing and photography",
    ],
    languagesTitle: "Languages",
    languages: ["Spanish (native)", "English (intermediate)", "Portuguese (intermediate)"],
    toolsTitle: "Skills",
    tools: [
      "UX/UI",
      "Art direction",
      "Brand identity",
      "Visual systems",
      "Graphic design",
      "Front-end development",
      "AI automation",
      "AI agents and assistants",
      "API integration",
      "Online marketing",
      "Social media content",
      "Photography",
      "Video",
      "Astro",
      "Next.js",
      "React",
      "GSAP",
      "Motion",
      "Three.js",
      "WordPress",
      "Webflow",
      "Python",
      "n8n",
      "Claude",
      "OpenAI",
      "Google",
      "Meta",
      "WhatsApp",
      "Instagram",
      "GitHub",
      "Mercado Libre",
      "Airtable",
      "Photoshop",
      "Illustrator",
      "InDesign",
      "Lightroom",
      "Premiere",
      "After Effects",
      "Figma",
      "Canva",
      "CapCut",
    ],
  },
};
