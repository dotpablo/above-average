export const SITE = {
  // El sitio es la persona. "Above Average" quedo como nombre del producto
  // (el OS) y del libro. El newsletter se llama "In Production" (ver abajo).
  name: "Pablo Marichal",
  url: "https://pablomarichal.com",
  title: "Pablo Marichal",
  description:
    "Corredor de 19 maratones con Garmin desde 2012, uruguayo criado en Venezuela, padre de dos. De día lidero adopción de IA en corporaciones grandes. Escribo y grabo sobre correr con datos después de los 40 y sobre lo que la IA le hace al trabajo.",
  author: "Pablo Marichal",
  social: {
    linkedin: "https://www.linkedin.com/in/pablomarichal/",
    youtube: "https://www.youtube.com/channel/UCdN9d7T7HZ6Pqmf0nGn8Ngg",
    instagram: "https://www.instagram.com/pablomarichal_",
    instagramCooking: "https://www.instagram.com/pablo_cocinando/",
    tiktok: "https://www.tiktok.com/@pablomarichal_",
    threads: "https://www.threads.net/@pablomarichal_",
    x: "https://x.com/dotpablo",
    email: "mailto:pablomarichal@gmail.com",
  },
};

/** El newsletter y blog de analisis enterprise. Vive adentro del sitio. */
export const NEWSLETTER = {
  name: "In Production",
  tagline:
    "Lo que pasa de verdad con la IA adentro de las empresas grandes, escrito por alguien que estuvo adentro implementándola. 56 ediciones, en español y en inglés. Sin humo, sin hype, sin vender nada.",
};

/**
 * Formularios de Kit (ex ConvertKit). Es otra lista, aparte de Buttondown:
 * la gente que llega desde Instagram por running, no la de In Production.
 * El ID sale de la URL del formulario en Kit (app.kit.com/forms/designers/<ID>/edit).
 * Kit manda el PDF solo, por el "incentive email" del formulario.
 */
export const KIT = {
  garminFormId: "10134124",
  maratonesFormId: "10139453",
  // Formulario "garminbot" (tag garminbot). Formulario nuevo de noviembre 2026.
  botFormId: "10209183",
};
