// Fichas que Google puede indexar (por su slug de ARTICLE_SLUGS).
//
// El resto se publica igual y se enlaza desde el directorio, pero lleva
// "noindex" y no entra en el sitemap. En diciembre de 2026 Google dejó de mostrar
// casi todo el sitio: demasiadas fichas cortas y parecidas. Mejor pocas y buenas.
//
// Una herramienta nueva entra SIN indexar. Para añadirla aquí, su ficha tiene que:
//   1. tener los precios comprobados en la web oficial, con la fecha en el texto
//      ("Verificados el 22 de diciembre de 2026 en ...");
//   2. contar algo que la web oficial no cuenta: un caso con números, una pega
//      concreta, con quién se compara y cuándo no conviene;
//   3. hablar de la herramienta, nunca de "la ficha", "el registro" o "esta lista".
export const INDEXED = new Set([
  // Tienen página de comparativa
  'chatgpt', 'claude', 'make', 'zapier', 'quickbooks', 'xero', 'mailchimp', 'brevo',
  'jobber', 'housecall-pro', 'calendly', 'calcom', 'typeform', 'tally', 'ollama', 'lm-studio',
  // Las que más buscaba la gente en Google (Search Console, nov-dic 2026)
  'slack', 'buffer', 'deepl', 'kit', 'photoroom', 'riverside', 'wave', 'elevenlabs',
  'notion', 'canva', 'honeybook', 'homebase', 'freshbooks', 'pandadoc',
])

const LINK = 'https://sunrisewebs.com'

// Página "Cómo revisamos" (/como-revisamos y /en/how-we-review).
export const METHOD = {
  path: { es: '/como-revisamos', en: '/en/how-we-review' },
  link: { es: 'Cómo revisamos', en: 'How we review' },
  title: { es: 'Cómo revisamos las herramientas | Directorio IA', en: 'How we review the tools | AI Tools Directory' },
  description: {
    es: 'Quién hace el Directorio IA, de dónde salen los precios, qué hace la inteligencia artificial y qué no hemos probado.',
    en: 'Who makes the AI Tools Directory, where the prices come from, what AI does here and what we have not tested.',
  },
  h1: { es: 'Cómo <em>revisamos</em>', en: 'How we <em>review</em>' },
  sections: {
    es: [
      ['Quién lo hace', [`El Directorio IA es un proyecto de <a href="${LINK}">Sunrise Digital</a>, una agencia que hace webs para negocios pequeños. Sirve para saber qué herramienta te conviene y cuánto te va a costar de verdad.`]],
      ['De dónde salen los precios', ['De la página oficial de precios de cada herramienta. Cuando una ficha dice «precios comprobados», la fecha es el día en que se miró esa página. Los precios cambian sin avisar: confirma siempre en la web oficial antes de pagar.', 'Van en dólares y sin impuestos, salvo que la ficha diga otra cosa.']],
      ['Qué hace la inteligencia artificial', ['Un agente de IA revisa las páginas de precios, busca novedades y ayuda a escribir las fichas. Los cambios quedan apuntados en el registro de la portada.']],
      ['Qué no hacemos', ['No hemos usado a fondo todas las herramientas. Las fichas comparan lo que cada empresa publica: planes, límites y condiciones. Los ejemplos de negocios son situaciones típicas, no clientes reales.', 'La ficha de Muse incluye nuestro código de invitación: si lo usas, tú y nosotros recibimos créditos.']],
      ['Si ves un error', [`Escríbenos desde <a href="${LINK}">sunrisewebs.com</a> y lo corregimos.`]],
    ],
    en: [
      ['Who makes it', [`The AI Tools Directory is a project by <a href="${LINK}">Sunrise Digital</a>, an agency that builds websites for small businesses. It helps you see which tool suits you and what it will really cost.`]],
      ['Where the prices come from', ["From each tool's official pricing page. When a page says “prices checked,” the date is the day that page was read. Prices change without notice: always confirm on the official site before you pay.", 'They are in US dollars and before tax, unless the page says otherwise.']],
      ['What AI does here', ['An AI agent reads the pricing pages, looks for news and helps write the pages. Changes are noted in the log on the home page.']],
      ["What we don't do", ["We haven't used every tool in depth. The pages compare what each company publishes: plans, limits and conditions. The business examples are typical situations, not real clients.", 'The Muse page includes our invitation code: if you use it, you and we both get credits.']],
      ['If you spot a mistake', [`Write to us through <a href="${LINK}">sunrisewebs.com</a> and we will fix it.`]],
    ],
  },
}
