import { siteConfig } from "@/config/site";
import { t, type Lang } from "@/i18n/ui";
import { workHref, type Work } from "@/lib/work";

const absolute = (path: string) => new URL(path, siteConfig.siteUrl).toString();

const person = {
  "@type": "Person",
  "@id": absolute("/#person"),
  name: siteConfig.name,
  url: siteConfig.siteUrl,
  sameAs: siteConfig.socials
    .filter((social) => social.href.startsWith("http"))
    .map((social) => social.href),
};

export const websiteSchema = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@graph": [
    person,
    {
      "@type": "WebSite",
      "@id": absolute("/#website"),
      name: siteConfig.name,
      url: siteConfig.siteUrl,
      description: t(lang).description,
      inLanguage: t(lang).htmlLang,
      publisher: { "@id": absolute("/#person") },
    },
  ],
});

export const workSchema = (work: Work, image: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CreativeWork",
      name: `${work.data.title}: ${work.data.headline}`,
      description: work.data.summary,
      image: absolute(image),
      ...(work.data.year ? { dateCreated: String(work.data.year) } : {}),
      url: absolute(workHref(work)),
      inLanguage: t(work.lang).htmlLang,
      creator: { "@id": absolute("/#person") },
    },
    person,
  ],
});
