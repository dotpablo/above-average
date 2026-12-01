/**
 * Dos idiomas, dos árboles de rutas.
 *
 *   español  → la raíz        (/blog, /about…)   — URLs ya indexadas, no se tocan
 *   inglés   → /en            (/en/blog, /en/about…)
 *
 * Cada página declara `canonical` hacia sí misma y `languages` con su par.
 * El canónico NO apunta de una versión a la otra: eso le diría a Google que
 * desindexe la española, que es donde están los 87 artículos que ya rankean.
 * La preferencia por el inglés se expresa con `x-default`, no con el canónico.
 */
export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "es";

/** Prefijo de ruta de cada idioma. El español vive en la raíz. */
export function prefix(locale: Locale): string {
  return locale === "es" ? "" : "/en";
}

/**
 * Equivalencias de ruta entre idiomas. La clave es el camino en español
 * (sin barra inicial); el valor, el camino en inglés bajo /en.
 */
const RUTAS: Record<string, string> = {
  "": "",
  about: "about",
  blog: "blog",
  videos: "videos",
  charlas: "talks",
  recursos: "resources",
  "trabajar-juntos": "contact",
};

export function pathFor(locale: Locale, esPath: string): string {
  const limpio = esPath.replace(/^\/|\/$/g, "");
  if (locale === "es") return `/${limpio}`.replace(/\/$/, "") || "/";
  const en = RUTAS[limpio];
  if (en === undefined) return `/en/${limpio}`.replace(/\/$/, "");
  return `/en/${en}`.replace(/\/$/, "") || "/en";
}

export interface Dict {
  nav: { blog: string; running: string; resources: string; talks: string; about: string; videos: string };
  switcher: { label: string; other: string; otherHref: (p: string) => string };
  footer: { blog: string; running: string; resources: string; talks: string; about: string; videos: string };
  blog: { title: string; editions: (n: number) => string; readMore: string; search: string; all: string };
  post: { readingTime: (t: string) => string; alsoIn: string; alsoInEs: string };
}

export const DICT: Record<Locale, Dict> = {
  es: {
    nav: { blog: "Escritos", running: "Correr", resources: "Recursos", talks: "Charlas", about: "About", videos: "Videos" },
    switcher: { label: "Idioma", other: "English", otherHref: (p) => p },
    footer: { blog: "Escritos", running: "Correr", resources: "Recursos", talks: "Charlas", about: "About", videos: "Videos" },
    blog: {
      title: "In Production",
      editions: (n) => `${n} ediciones`,
      readMore: "Leer",
      search: "Buscar posts",
      all: "Todos",
    },
    post: {
      readingTime: (t) => t,
      alsoIn: "Read this in English",
      alsoInEs: "Leer en español",
    },
  },
  en: {
    nav: { blog: "Writing", running: "Running", resources: "Resources", talks: "Talks", about: "About", videos: "Videos" },
    switcher: { label: "Language", other: "Español", otherHref: (p) => p },
    footer: { blog: "Writing", running: "Running", resources: "Resources", talks: "Talks", about: "About", videos: "Videos" },
    blog: {
      title: "In Production",
      editions: (n) => `${n} editions`,
      readMore: "Read",
      search: "Search posts",
      all: "All",
    },
    post: {
      readingTime: (t) => t,
      alsoIn: "Leer en español",
      alsoInEs: "Read this in English",
    },
  },
};

/** Metadatos del sitio por idioma. */
export const SITE_I18N: Record<Locale, { title: string; description: string; tagline: string }> = {
  es: {
    title: "Pablo Marichal",
    description:
      "Corredor de 19 maratones con Garmin desde 2012, uruguayo criado en Venezuela, padre de dos. De día lidero adopción de IA en corporaciones grandes. Escribo y grabo sobre correr con datos después de los 40 y sobre lo que la IA le hace al trabajo.",
    tagline:
      "Lo que pasa de verdad con la IA adentro de las empresas grandes, escrito por alguien que estuvo adentro implementándola. Sin humo, sin hype, sin vender nada.",
  },
  en: {
    title: "Pablo Marichal",
    description:
      "Enterprise AI adoption on SAP, from the inside. Twenty years in large corporations, twelve in SAP, now leading AI on systems that cannot go down. I write In Production: what AI is actually doing to enterprise work, not what the announcement says.",
    tagline:
      "What is actually happening with AI inside large enterprises, written by someone who was there implementing it. No hype, nothing to sell.",
  },
};
