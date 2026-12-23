// Runs on every Vercel deploy. index.html stays the single source of truth (the
// daily review edits only that file); this script reads its data and writes
// dist/ with the listing in plain HTML and one real page per tool, in Spanish
// and English, so search engines can read and link to each of them.
//
// If the data can't be read, the site is published exactly as index.html is.
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import { HUBS, HUB_COPY } from './hubs.mjs'
import { COMPARISONS, COMPARE_COPY } from './compare.mjs'
import { INDEXED, METHOD } from './indexed.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const SITE = 'https://ia.sunrisewebs.com'
// Same Search Console tag as sunrisewebs.com and loyalty.sunrisewebs.com (one Google account),
// so the subdomain can be verified in Search Console with one click.
const GSC = '<meta name="google-site-verification" content="rawOA2FAvOkRrYzanEJDRgmK5saVCoPcpU2o_bVVU54">'
const SKIP = new Set(['.git', '.github', '.vercel', 'dist', 'scripts', 'node_modules', 'vercel.json', 'README.md', 'index.html', 'sitemap.xml'])

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const pad = (n) => String(n).padStart(2, '0')
const json = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
const arrow = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>'

const clip = (text, max = 155) => {
  const plain = text.replace(/\s+/g, ' ').trim()
  if (plain.length <= max) return plain
  return `${plain.slice(0, max - 1).replace(/[\s,;:.·-]+\S*$/, '')}…`
}

const toolPath = (lang, slug) => (lang === 'en' ? `/en/tools/${slug}` : `/herramientas/${slug}`)
const homePath = (lang) => (lang === 'en' ? '/en' : '/')

// The day the prices were last checked, read from the Spanish article
// ("Verificados el 22 de diciembre de 2026 en ..."). Null when it gives none.
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const checkedOn = (article) => {
  const text = article.es.sections.flatMap((s) => [s.h, ...s.ps]).join(' ').replace(/<[^>]+>/g, '')
  const m = text.match(new RegExp(`(?:verificad|revisad|comprobad)[oa]s?(?: hoy)?,? (?:el )?(\\d{1,2}) de (${MONTHS.join('|')}) de (\\d{4})`, 'i'))
  return m ? `${m[3]}-${pad(MONTHS.indexOf(m[2].toLowerCase()) + 1)}-${pad(m[1])}` : null
}
const longDate = (iso, lang) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === 'en' ? 'en-US' : 'es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const FACTS = {
  es: { by: 'Por', checked: 'Precios comprobados el', title: 'En corto', price: 'Precio', free: 'Plan gratis', yes: 'Sí', no: 'No', cat: 'Tipo', site: 'Web oficial', alt: 'Comparado con las alternativas', tool: 'Herramienta' },
  en: { by: 'By', checked: 'Prices checked', title: 'At a glance', price: 'Price', free: 'Free plan', yes: 'Yes', no: 'No', cat: 'Type', site: 'Official site', alt: 'Compared with the alternatives', tool: 'Tool' },
}


// Títulos y descripciones a mano para las fichas que ya salen en Google,
// escritos con las búsquedas reales de Search Console (revisión 2026-12-12; ampliada 2026-12-16 con las fichas que ya salen entre los 10 primeros).
const SEO = {
  es: {
    slack: ['Slack para empresas pequeñas: qué es, precios y plan gratis', 'Qué es Slack, cuánto cuesta en 2026 y cuándo basta el plan gratis para un equipo de 3 a 10 personas. Límites, precio de Pro y alternativas.'],
    elevenlabs: ['ElevenLabs: precios, plan gratis y si puedes monetizar en YouTube', 'Qué es ElevenLabs, cuánto cuesta (gratis o desde $5/mes) y si puedes monetizar en YouTube con sus voces: licencia comercial y reglas de YouTube.'],
    kit: ['Kit (antes ConvertKit): qué es, precios y para quién es', 'Kit, antes ConvertKit, es email marketing para creadores y negocios que venden por su lista. Qué incluye el plan gratis, precios y alternativas.'],
    brevo: ['Brevo para empresas: precios, plan gratis y funciones', 'Brevo (antes Sendinblue): precios 2026, qué trae el plan gratis y para qué tipo de negocio sale más barato que Mailchimp. Funciones y límites.'],
    mailchimp: ['Qué es Mailchimp: funcionalidades, precios y plan gratis', 'Qué es Mailchimp y para qué sirve: funcionalidades principales, precios 2026 y límites del plan gratis. Cuándo te conviene y cuándo no.'],
    deepl: ['DeepL: qué es, plan gratis y precios para traducir documentos', 'DeepL traduce entre inglés y español sin que suene a traducción. Qué cubre el plan gratis, cuándo hace falta pagar para traducir documentos y alternativas.'],
    notion: ['Notion AI: qué es, para qué sirve y cuánto cuesta', 'Qué es Notion AI, para qué sirve en un negocio pequeño y cuánto cuesta. Cuándo compensa si tu equipo ya trabaja en Notion y cuándo no.'],
    typeform: ['Typeform en español: qué es, para qué sirve y precios', 'Qué es Typeform y para qué sirve: formularios en español para presupuestos, reservas y encuestas. Plan gratis de 10 respuestas al mes, precios y alternativas.'],
    clickup: ['Qué es ClickUp: para qué sirve, plan gratis y precios', 'Qué es ClickUp y para qué sirve en un equipo pequeño: tareas, documentos y chat con IA. Qué trae el plan gratis, sus límites y cuándo pagar.'],
    lovable: ['Qué es Lovable: crear una app sin programar y precios', 'Qué es Lovable y para qué sirve: crear la herramienta que tu negocio necesita sin desarrollador. Cómo funciona, precios y límites del plan gratis.'],
    honeybook: ['HoneyBook: qué es, precio y para qué negocios sirve', 'HoneyBook junta presupuestos, contratos, facturas y cobros para negocios de servicios por $29 al mes. Para quién compensa, límites y alternativas.'],
    jobber: ['Jobber: qué es, precios y si compensa para tu negocio de oficios', 'Jobber reúne presupuestos, agenda, facturas y cobros para negocios de oficios. Cuánto cuesta, cómo sube el precio con cada trabajador y alternativas.'],
    photoroom: ['Photoroom: qué es, precio y cómo hacer fotos de producto', 'Photoroom quita el fondo y deja tus fotos de producto como de estudio con el móvil. Precio ($13/mes), plan gratis y para qué tiendas compensa.'],
    substack: ["Substack: precio, comisión del 10% y si te conviene", "Publicar en Substack es gratis y sin límite de suscriptores: solo pagas el 10% de cada suscripción de pago más Stripe. Cuándo sale caro y alternativas."],
    synthesia: ["Synthesia: qué es, plan gratis y precio desde $19/mes", "Synthesia hace vídeos con un presentador de IA a partir de un guion, en más de 140 idiomas. Qué trae el plan gratis (10 min/mes), precios y para quién es."],
    manychat: ["Manychat: precios 2026, plan gratis y qué cambió", "Manychat responde comentarios y DMs de Instagram por ti. Plan gratis de 25 contactos, Essential $17/mes, Pro $39/mes y el cambio de marzo de 2026."],
    "surfer-seo": ["Surfer SEO: qué es, para qué sirve y precios", "Qué hace Surfer SEO para que Google y las IA citen tu web, y sus precios: sin plan gratis, Discovery $49/mes y prueba de 7 días."],
    wave: ["Wave Financial: contabilidad gratis, precios y límites", "Wave da facturas y contabilidad gratis de verdad; el Pro cuesta $19/mes. Comisiones por cobro con tarjeta, qué no trae el gratis y solo EE. UU. y Canadá."],
    "housecall-pro": ["Housecall Pro: qué es, precios y comparación con Jobber", "Housecall Pro junta presupuestos, rutas, cobros y reseñas para oficios a domicilio, en español. Precios desde $59/mes y en qué se diferencia de Jobber."],
    homebase: ["Homebase: horarios y fichajes gratis para tu negocio", "Homebase hace turnos, fichajes y mensajes del equipo gratis para un local con hasta 10 empleados. Precio por local desde $30/mes y para quién es."],
    pandadoc: ["PandaDoc: qué es, plan gratis y precios por usuario", "PandaDoc envía presupuestos que el cliente firma y paga desde el móvil. Plan gratis de 5 documentos al mes, Starter desde $19 por usuario y alternativas."],
  },
  en: {
    buffer: ['Buffer scheduling tool: free plan, pricing and limits', 'Buffer schedules your social posts so you don\'t have to publish by hand. What the free plan covers for one business, paid pricing and alternatives.'],
    riverside: ['Riverside pricing: plans, Magic Clips and free plan limits', 'What Riverside costs, what you get with Magic Clips, and why the free plan is only for a one-off test. Who it is worth it for and alternatives.'],
    wave: ['Wave accounting for small business: pricing and features', 'What Wave costs, what the free accounting and invoicing plan includes, and when a small business should pay for more. Limits and alternatives.'],
    jobber: ['Jobber pricing for small business: is it worth it?', 'Jobber puts quotes, scheduling, invoices and payments for trade businesses in one app. What it costs, how price grows with each user, and alternatives.'],
    tally: ['Tally forms: the most generous free form builder', 'The Tally free plan gives you unlimited forms and responses (fair use); it only charges to remove its branding. What you get, Pro pricing and alternatives.'],
    shortwave: ['Shortwave email: pricing, AI features and who it is for', 'Shortwave is an AI email client for people whose inbox is their office. What its AI does, what it costs ($30/month tier) and who should skip it.'],
    honeybook: ['HoneyBook pricing: what it costs and who it is for', 'HoneyBook brings quotes, contracts, invoices and payments together for service businesses from $29/month. Who it suits, limits and alternatives.'],
    slack: ['Slack for small business: pricing, free plan and limits', 'What Slack costs in 2026, when the free plan is enough for a 3 to 10 person team, and what you get with Pro. Limits and alternatives.'],
    substack: ["Substack pricing: the 10% fee explained", "Publishing on Substack is free with no subscriber limit: you pay 10% of each paid subscription plus Stripe. When it gets expensive and alternatives."],
    quickbooks: ["QuickBooks Online pricing: free plan limits and plans", "QuickBooks Online has a free plan with 2 invoices a month; Simple Start is $38/month. Which plan a small business needs, AI features and alternatives."],
    klaviyo: ["Klaviyo pricing: free plan limits for online stores", "Klaviyo is free up to 250 profiles and 500 emails a month with every feature; Email starts at $20/month. Who it suits on Shopify and alternatives."],
    synthesia: ["Synthesia pricing: free plan and AI video for training", "Synthesia turns a script into a video with an AI presenter in 140+ languages. What the free plan (10 min/month) covers, pricing from $19/month."],
    runway: ["Runway pricing: credits, plans and what video costs", "Runway generates video from text. Free 125 credits, Standard $12/month annual, Pro $28/month, and how fast Gen-4.5 burns 12 credits a second."],
    pipedrive: ["Pipedrive for small business: pricing and Nova AI", "Pipedrive puts contacts, deals and follow-ups on one board, with Nova AI. 14-day free trial, Lite from $14/user/month annual, and who it suits."],
  },
}

const COPY = {
  es: {
    site: 'Directorio IA',
    home: 'Directorio',
    related: 'Otras herramientas',
    title: (name) => `${name}: qué es, para qué sirve y precios | Directorio IA`,
    crumb: 'Herramientas de IA',
  },
  en: {
    site: 'AI Tools Directory',
    home: 'Directory',
    related: 'More tools',
    title: (name) => `What is ${name}? Pricing and uses for small business | AI Tools Directory`,
    crumb: 'AI tools',
  },
}

function readData(html) {
  const start = html.lastIndexOf('<script>') + '<script>'.length
  const code = html.slice(start, html.lastIndexOf('</script>'))
  const slugs = code.match(/^const ARTICLE_SLUGS = .*$/m)?.[0]
  const articlesAt = code.indexOf('const ART_MUSE =')
  const articlesEnd = code.indexOf('const articleEl =')
  const dataEnd = code.indexOf('const $ = s=>')
  if (!slugs || articlesAt < 0 || articlesEnd < 0 || dataEnd < 0) throw new Error('index.html changed shape')
  const box = {}
  vm.createContext(box)
  vm.runInContext(
    `${code.slice(0, dataEnd)}\n${slugs}\n${code.slice(articlesAt, articlesEnd)}\n` +
      'globalThis.DATA={TOOLS,TOOLS_EN,CAT_EN,UI,ARTICLE_SLUGS,ARTICLES,' +
      // Home page groups and labels (absent in older copies of index.html).
      'GROUPS:typeof homeGroups==="function"?homeGroups():null,' +
      'TRADES:typeof TRADES==="object"?TRADES:[],' +
      'COMPARE:typeof COMPARE==="object"?COMPARE:[],' +
      'FREE:typeof hasFreePlan==="function"?TOOLS.map(hasFreePlan):TOOLS.map(()=>false),' +
      'HOME_UI:typeof HOME_UI==="object"?{es:{featured:HOME_UI.es.featured,freeTag:HOME_UI.es.freeTag,guide:HOME_UI.es.guide,hubsTitle:HOME_UI.es.hubsTitle,hubsCats:HOME_UI.es.hubsCats,hubsTrades:HOME_UI.es.hubsTrades,hubsCompare:HOME_UI.es.hubsCompare},en:{featured:HOME_UI.en.featured,freeTag:HOME_UI.en.freeTag,guide:HOME_UI.en.guide,hubsTitle:HOME_UI.en.hubsTitle,hubsCats:HOME_UI.en.hubsCats,hubsTrades:HOME_UI.en.hubsTrades,hubsCompare:HOME_UI.en.hubsCompare}}:null}',
    box,
  )
  const data = JSON.parse(JSON.stringify(box.DATA))
  if (!data.TOOLS.length || data.TOOLS.length !== data.TOOLS_EN.length) throw new Error('tool lists do not match')
  return data
}

function build(html, data, lastmod) {
  const { TOOLS, TOOLS_EN, CAT_EN, UI, ARTICLE_SLUGS, ARTICLES, FREE } = data
  const TRADES = data.TRADES || []
  const COMPARE = data.COMPARE || []
  const GROUPS = data.GROUPS || [...new Set(TOOLS.map((t) => t.cat))].map((c) => ({ id: c, es: c, en: CAT_EN[c] || c, cats: [c] }))
  const HOME_UI = data.HOME_UI || { es: { featured: 'Destacadas', freeTag: 'Plan gratis' }, en: { featured: 'Featured', freeTag: 'Free plan' } }
  const style = html.match(/<style>[\s\S]*?<\/style>/)[0].replace(/\.art-body h3/g, '.art-body h2')
  const fonts = html.match(/<link rel="preconnect"[\s\S]*?rel="stylesheet">/)[0]

  const tools = TOOLS.map((tool, i) => {
    const slug = ARTICLE_SLUGS[tool.name]
    const article = slug && ARTICLES[slug]
    return {
      ...tool,
      index: i,
      slug: article?.es && article?.en ? slug : null,
      article,
      text: {
        es: { desc: tool.desc, price: tool.price, cat: tool.cat },
        en: { desc: TOOLS_EN[i].desc, price: TOOLS_EN[i].price, cat: CAT_EN[tool.cat] || tool.cat },
      },
    }
  })
  const withPage = tools.filter((t) => t.slug)
  const indexed = withPage.filter((t) => INDEXED.has(t.slug))
  for (const slug of INDEXED) if (!withPage.some((t) => t.slug === slug)) console.warn(`indexed.mjs lists ${slug}, which has no page`)

  // Same markup the page script draws (index.html, "PORTADA"): three featured
  // tools, then every tool in a compact row, grouped by type of tool.
  const nameLink = (tool, lang, html) =>
    tool.slug ? `<a class="e-title-link" href="${toolPath(lang, tool.slug)}">${html}</a>` : html
  const visit = (tool, lang) =>
    `<a class="e-link" href="${esc(tool.url)}" target="_blank" rel="noopener">${esc(UI[lang].visit)} ${arrow}<span class="sr"> ${esc(tool.name)}</span></a>`
  const entry = (tool, lang) => {
    const t = tool.text[lang]
    const free = FREE[tool.index] ? ` · <span class="free">${esc(HOME_UI[lang].freeTag)}</span>` : ''
    return `<article class="e" data-i="${tool.index}"><div class="e-head"><h3 class="e-name">${nameLink(tool, lang, esc(tool.name))}</h3><span class="e-cat mono">${pad(tool.index + 1)} · ${esc(t.cat)}${free}</span></div><p class="e-desc">${esc(t.desc)}</p><span class="e-price">${esc(t.price)}</span>${visit(tool, lang)}</article>`
  }
  const featured = (lang) =>
    `<h2 class="feat-title mono">${esc(HOME_UI[lang].featured)}</h2><div class="feat-list">${tools
      .slice(0, 3)
      .map((tool, i) => {
        const t = tool.text[lang]
        const read = tool.slug ? `<a class="e-art-hint mono" href="${toolPath(lang, tool.slug)}">${esc(UI[lang].artHint)}</a>` : ''
        return `<article class="f"><span class="f-top mono">${i === 0 ? esc(UI[lang].badge) : pad(i + 1)} — ${esc(t.cat)}</span><h3 class="f-name">${nameLink(tool, lang, esc(tool.name))}</h3><p class="f-desc">${esc(t.desc)}</p><span class="e-price">${esc(t.price)}</span><div class="f-links">${read}${visit(tool, lang)}</div></article>`
      })
      .join('')}</div>`
  const groupId = (g) => `g-${g.id}`

  // Category and business-type pages: a group or trade gets one when
  // index.html gives it a "page" address and scripts/hubs.mjs has its text.
  const hubOf = (kind, x) => (x.page ? HUBS.find((h) => h.kind === kind && h.id === x.id) : null)
  const hubPath = (kind, x, lang) =>
    `${kind === 'group' ? HUB_COPY[lang].groupBase : HUB_COPY[lang].tradeBase}/${x.page[lang]}`
  const hubList = [
    ...GROUPS.filter((g) => hubOf('group', g)).map((g) => ({ kind: 'group', x: g, hub: hubOf('group', g) })),
    ...TRADES.filter((t) => hubOf('trade', t)).map((t) => ({ kind: 'trade', x: t, hub: hubOf('trade', t) })),
  ]
  const hubName = (x, lang) => x[lang]
  const linkTools = (html, lang) =>
    html.replace(/\[\[([^\]]+)\]\]/g, (_, name) => {
      const tool = tools.find((t) => t.name === name)
      if (!tool) throw new Error(`hubs.mjs names a tool that is not in TOOLS: ${name}`)
      const label = lang === 'en' && name === 'Gemini en Google Workspace' ? 'Gemini in Google Workspace' : name === 'Quo (antes OpenPhone)' ? (lang === 'en' ? 'Quo (formerly OpenPhone)' : 'Quo') : name
      return tool.slug ? `<a href="${toolPath(lang, tool.slug)}">${esc(label)}</a>` : esc(label)
    })
  // Comparison pages: one per entry in COMPARE (index.html) with its text in
  // scripts/compare.mjs.
  const cmpList = COMPARE.map((c) => {
    const text = COMPARISONS[c.slug]
    if (!text) throw new Error(`COMPARE lists ${c.slug} but scripts/compare.mjs has no text for it`)
    const a = tools.find((t) => t.name === c.a)
    const b = tools.find((t) => t.name === c.b)
    if (!a || !b) throw new Error(`COMPARE ${c.slug} names a tool that is not in TOOLS`)
    return { ...c, text, ta: a, tb: b }
  })
  const short = (name) => name.replace(/ Online$/, '').replace(/ \(antes OpenPhone\)$/, '')
  const cmpName = (c) => `${short(c.a)} vs ${short(c.b)}`
  const cmpPath = (c, lang) => `${COMPARE_COPY[lang].base}/${c.slug}`
  const cmpCol = (lang, heading, skip) =>
    cmpList.length && heading
      ? `<div><h3 class="mono">${esc(heading)}</h3><ul>${cmpList.filter((c) => c !== skip).map((c) => `<li><a href="${cmpPath(c, lang)}">${esc(cmpName(c))}</a></li>`).join('')}</ul></div>`
      : ''
  const hubsNav = (lang, current) => {
    const li = (h) =>
      h === current ? '' : `<li><a href="${hubPath(h.kind, h.x, lang)}">${esc(hubName(h.x, lang))}</a></li>`
    return `<div class="hubs-cols"><div><h3 class="mono">${esc(HUB_COPY[lang].more)}</h3><ul>${hubList.filter((h) => h.kind === 'group').map(li).join('')}</ul></div><div><h3 class="mono">${esc(HUB_COPY[lang].trades)}</h3><ul>${hubList.filter((h) => h.kind === 'trade').map(li).join('')}</ul></div>${cmpCol(lang, COMPARE_COPY[lang].inDir)}</div>`
  }
  const homeHubs = (lang) =>
    HOME_UI[lang].hubsTitle
      ? `<h2 class="sec-title" id="hubs-title">${HOME_UI[lang].hubsTitle}</h2><div class="hubs-cols"><div><h3 class="mono">${esc(HOME_UI[lang].hubsCats)}</h3><ul>${hubList.filter((h) => h.kind === 'group').map((h) => `<li><a href="${hubPath(h.kind, h.x, lang)}">${esc(hubName(h.x, lang))}</a></li>`).join('')}</ul></div><div><h3 class="mono">${esc(HOME_UI[lang].hubsTrades)}</h3><ul>${hubList.filter((h) => h.kind === 'trade').map((h) => `<li><a href="${hubPath(h.kind, h.x, lang)}">${esc(hubName(h.x, lang))}</a></li>`).join('')}</ul></div>${cmpCol(lang, HOME_UI[lang].hubsCompare)}</div>`
      : ''
  const cmpPage = (c, lang) => {
    const k = COMPARE_COPY[lang]
    const T = c.text
    const path = cmpPath(c, lang)
    const pair = [c.ta, c.tb]
    const head = pair.map((t) => `<th scope="col">${nameLink(t, lang, esc(short(t.name)))}</th>`).join('')
    const row = (label, cells) => `<tr><th scope="row" class="mono">${esc(label)}</th>${cells.map((x) => `<td>${x}</td>`).join('')}</tr>`
    const rows = [
      row(k.price, pair.map((t) => `<span class="cmp-price">${esc(t.text[lang].price)}</span>`)),
      row(k.free, pair.map((t) => (FREE[t.index] ? `<span class="free">${k.yes}</span>` : k.no))),
      ...T.rows.map((r) => row(r.k[lang], [esc(r.a[lang]), esc(r.b[lang])])),
    ].join('')
    const hub = hubList.find((h) => h.kind === 'group' && h.x.cats.includes(c.ta.cat))
    const pick = (t, text) =>
      `<div><h2>${esc(k.pick(short(t.name)))}</h2><p>${linkTools(text[lang], lang)}</p>${t.slug ? `<p><a class="cmp-full mono" href="${toolPath(lang, t.slug)}">${esc(k.readFull(short(t.name)))}</a></p>` : ''}</div>`
    const body = `<article class="hub cmp wrap">
<a class="art-back" href="${hub ? hubPath(hub.kind, hub.x, lang) : homePath(lang)}">← ${esc(hub ? hubName(hub.x, lang) : HUB_COPY[lang].crumbHome)}</a>
<p class="mono art-kick">${esc(k.kick)}</p>
<h1 class="art-title hub-title">${esc(short(c.a))} <em>vs</em> ${esc(short(c.b))}</h1>
<div class="art-body hub-intro"><h2>${esc(k.short)}</h2><p>${linkTools(T.answer[lang], lang)}</p></div>
<div class="hub-list-head"><h2>${esc(k.table)}</h2><p class="mono">${esc(k.priceNote)}</p></div>
<div class="cmp-scroll"><table class="cmp-table"><thead><tr><td></td>${head}</tr></thead><tbody>${rows}</tbody></table></div>
<div class="art-body hub-intro cmp-picks">${pick(c.ta, T.pickA)}${pick(c.tb, T.pickB)}</div>
<div class="hub-list-head"><h2>${esc(k.both)}</h2></div>
<div class="dir hub-list"><div class="grp-list">${pair.map((t) => entry(t, lang)).join('')}</div></div>
<nav class="hubs hub-more" aria-label="${esc(k.more)}"><div class="hubs-cols">${cmpCol(lang, k.more, c)}${hub ? `<div><h3 class="mono">${esc(HUB_COPY[lang].inDir)}</h3><ul><li><a href="${hubPath(hub.kind, hub.x, lang)}">${esc(hubName(hub.x, lang))}</a></li></ul></div>` : ''}</div></nav>
</article>`
    return page({
      lang,
      path,
      esPath: cmpPath(c, 'es'),
      enPath: cmpPath(c, 'en'),
      title: T.title[lang],
      description: T.description[lang],
      ld: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: T.title[lang],
          description: T.description[lang],
          inLanguage: lang,
          url: `${SITE}${path}`,
          about: pair.map((t) => ({
            '@type': 'SoftwareApplication',
            name: t.name,
            applicationCategory: 'BusinessApplication',
            url: t.slug ? `${SITE}${toolPath(lang, t.slug)}` : t.url,
          })),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: HUB_COPY[lang].crumbHome, item: `${SITE}${homePath(lang)}` },
            ...(hub ? [{ '@type': 'ListItem', position: 2, name: hubName(hub.x, lang), item: `${SITE}${hubPath(hub.kind, hub.x, lang)}` }] : []),
            { '@type': 'ListItem', position: hub ? 3 : 2, name: cmpName(c), item: `${SITE}${path}` },
          ],
        },
      ],
      body,
    })
  }
  const hubPage = (h, lang) => {
    const c = HUB_COPY[lang]
    const path = hubPath(h.kind, h.x, lang)
    const list =
      h.kind === 'group'
        ? tools.filter((t) => h.x.cats.includes(t.cat)).sort((a, b) => h.x.cats.indexOf(a.cat) - h.x.cats.indexOf(b.cat) || a.index - b.index)
        : h.x.tools.map((name) => tools.find((t) => t.name === name)).filter(Boolean)
    const free = list.filter((t) => FREE[t.index]).length
    const rows =
      h.kind === 'group' && h.x.cats.length > 1
        ? h.x.cats
            .map((cat) => {
              const inCat = list.filter((t) => t.cat === cat)
              return inCat.length ? `<section class="grp"><div class="grp-head"><h3 class="grp-title">${esc(lang === 'en' ? CAT_EN[cat] || cat : cat)} <span class="mono">${inCat.length}</span></h3></div><div class="grp-list">${inCat.map((t) => entry(t, lang)).join('')}</div></section>`
              : ''
            })
            .join('')
        : `<div class="grp-list">${list.map((t) => entry(t, lang)).join('')}</div>`
    const body = `<article class="hub wrap">
<a class="art-back" href="${homePath(lang)}">← ${esc(c.crumbHome)}</a>
<p class="mono art-kick">${esc(h.kind === 'group' ? (lang === 'en' ? 'Category' : 'Categoría') : (lang === 'en' ? 'By type of business' : 'Por tipo de negocio'))} · ${list.length} ${lang === 'en' ? 'tools' : 'herramientas'}</p>
<h1 class="art-title hub-title">${h.hub.h1[lang]}</h1>
<div class="art-body hub-intro">${h.hub.intro[lang].map((p) => `<p>${linkTools(p, lang)}</p>`).join('')}<h2>${h.hub.choose[lang].h}</h2>${h.hub.choose[lang].ps.map((p) => `<p>${linkTools(p, lang)}</p>`).join('')}</div>
<div class="hub-list-head"><h2>${esc(c.tools)}</h2><p class="mono">${esc(c.free(free, list.length))}</p></div>
<div class="dir hub-list">${rows}</div>
<nav class="hubs hub-more" aria-label="${esc(c.inDir)}">${hubsNav(lang, h)}</nav>
</article>`
    return page({
      lang,
      path,
      esPath: hubPath(h.kind, h.x, 'es'),
      enPath: hubPath(h.kind, h.x, 'en'),
      title: h.hub.title[lang],
      description: h.hub.description[lang],
      ld: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: h.hub.title[lang],
          description: h.hub.description[lang],
          inLanguage: lang,
          url: `${SITE}${path}`,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: list.length,
            itemListElement: list.map((t, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: t.name,
              url: t.slug ? `${SITE}${toolPath(lang, t.slug)}` : t.url,
            })),
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: c.crumbHome, item: `${SITE}${homePath(lang)}` },
            { '@type': 'ListItem', position: 2, name: hubName(h.x, lang), item: `${SITE}${path}` },
          ],
        },
      ],
      body,
    })
  }
  const grouped = (lang) =>
    GROUPS.map((g) => {
      const list = tools
        .filter((t) => g.cats.includes(t.cat))
        .sort((a, b) => g.cats.indexOf(a.cat) - g.cats.indexOf(b.cat) || a.index - b.index)
      if (!list.length) return ''
      const guide = hubOf('group', g) && HOME_UI[lang].guide ? `<a class="grp-more mono" href="${hubPath('group', g, lang)}">${esc(HOME_UI[lang].guide)}</a>` : ''
      return `<section class="grp" data-g="${esc(g.id)}" aria-labelledby="${groupId(g)}"><div class="grp-head"><h2 class="grp-title" id="${groupId(g)}">${esc(g[lang])} <span class="mono">${list.length}</span></h2>${guide}</div><div class="grp-list">${list.map((t) => entry(t, lang)).join('')}</div></section>`
    }).join('')

  const alternates = (es, en) =>
    `<link rel="alternate" hreflang="es" href="${SITE}${es}">\n<link rel="alternate" hreflang="en" href="${SITE}${en}">\n<link rel="alternate" hreflang="x-default" href="${SITE}${es}">`

  const social = (lang, title, description, url) =>
    `<meta property="og:type" content="website">\n<meta property="og:site_name" content="${COPY[lang].site}">\n<meta property="og:title" content="${esc(title)}">\n<meta property="og:description" content="${esc(description)}">\n<meta property="og:url" content="${url}">\n<meta property="og:image" content="${SITE}/og.png">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">`

  const page = ({ lang, path, esPath, enPath, title, description, ld, body, noindex }) => {
    const u = UI[lang]
    const url = `${SITE}${path === '/' ? '/' : path}`
    return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
${GSC}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script async src="https://www.googletagmanager.com/gtag/js?id=G-J2Z73Q2B3J"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-J2Z73Q2B3J');</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#000000">
${noindex ? '<meta name="robots" content="noindex,follow">\n' : ''}<link rel="canonical" href="${url}">
${alternates(esPath, enPath)}
${social(lang, title, description, url)}
${fonts}
${style}
<style>
.lang-switch a{display:inline-block;padding:7px 14px;font:600 12px var(--f-mono);text-decoration:none;color:var(--muted)}
.lang-switch a[aria-current]{background:var(--accent);color:var(--accent-ink)}
.art-related{margin-top:72px;max-width:68ch}
.art-related h2{margin:0 0 16px;font-weight:500;font-size:clamp(1.45rem,3vw,2rem);letter-spacing:-.025em}
.art-related ul{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}
.art-related li{border-bottom:1px solid var(--line)}
.art-related a{display:block;padding:14px 0;text-decoration:none}
.art-related a:hover{color:var(--accent)}
.index-head{padding:64px 0 32px}
.index-head h1{margin:0 0 20px;font-weight:600;letter-spacing:-.05em;line-height:.95;font-size:clamp(3rem,10vw,7rem)}
.index-head h1 em{font-family:var(--f-serif);font-weight:400;font-style:italic;letter-spacing:-.03em}
.index-head p{margin:0;max-width:52ch;color:var(--fg-2);line-height:1.65}
.en-tabs{display:flex;flex-wrap:wrap;gap:4px 22px;margin-top:28px}
.en-tabs a{text-decoration:none}
.grp{scroll-margin-top:16px}
.hub{padding-top:40px;padding-bottom:96px}
.hub-title{font-size:clamp(2.6rem,7vw,5.6rem);line-height:.95;max-width:16ch}
.hub-intro{margin-top:8px}
.hub-intro h2{margin:48px 0 16px;font-weight:500;font-size:clamp(1.45rem,3vw,2rem);letter-spacing:-.025em;line-height:1.1}
.hub-intro h2 em,.hub-title em{font-family:var(--f-serif);font-weight:400}
.hub-intro a,.art-hubs a{color:var(--fg);text-decoration:underline;text-decoration-color:var(--line-2);text-underline-offset:3px}
.hub-intro a:hover,.art-hubs a:hover{color:var(--accent)}
.hub-list-head{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px 16px;margin-top:72px;padding-bottom:12px;border-bottom:1px solid var(--line-2)}
.hub-list-head h2{margin:0;font-weight:500;font-size:clamp(1.6rem,4vw,2.6rem);letter-spacing:-.03em}
.hub-list-head p{margin:0;color:var(--muted)}
.hub-list .grp:first-child .grp-head{padding-top:24px}
.hub-list .grp-title{font-size:clamp(1.2rem,2.4vw,1.5rem)}
.hub-more{padding-top:72px}
.art-hubs{margin:24px 0 0;color:var(--muted);line-height:2}
.art-hubs + .art-hubs{margin-top:4px}
.cmp-scroll{overflow-x:auto}
.cmp-table{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:0;font-size:.98rem;line-height:1.5}
.cmp-table th,.cmp-table td{text-align:left;vertical-align:top;padding:14px 20px 14px 0;border-bottom:1px solid var(--line)}
.cmp-table thead th{font-weight:500;font-size:clamp(1.15rem,2.4vw,1.5rem);letter-spacing:-.02em;padding-top:20px;border-bottom-color:var(--line-2)}
.cmp-table thead a{color:var(--fg);text-decoration:none}
.cmp-table thead a:hover{color:var(--accent)}
.cmp-table tbody th{color:var(--muted);font-weight:500;font-size:11px;letter-spacing:.06em;text-transform:uppercase;width:20%}
.cmp-table td{color:var(--fg-2);width:40%}
.cmp-price{font-family:var(--f-mono);font-size:12.5px;color:var(--fg)}
@media (max-width:640px){
  .cmp-table thead td{display:none}
  .cmp-table{table-layout:auto}
  .cmp-table tr{display:grid;grid-template-columns:1fr 1fr;column-gap:16px}
  .cmp-table tbody th{grid-column:1/-1;width:auto;padding:16px 0 0;border-bottom:0}
  .cmp-table th,.cmp-table td{width:auto;padding-right:0}
  .cmp-table td{padding-top:6px}
}
.cmp-picks{display:grid;gap:8px 48px;margin-top:24px}
@media (min-width:900px){.cmp-picks{grid-template-columns:1fr 1fr;max-width:none}}
.cmp-picks h2{margin-top:48px}
.cmp-full{color:var(--fg-2);text-decoration:none}
.cmp-full:hover{color:var(--accent)}
.art-related .art-hubs a{display:inline;padding:0}
.art-by{margin:-8px 0 32px;color:var(--muted);line-height:1.8}
.art-by a{color:var(--fg-2);text-underline-offset:3px}
.facts{margin:48px 0 0;max-width:68ch}
.facts h2{margin:0 0 12px;font-weight:500;font-size:clamp(1.45rem,3vw,2rem);letter-spacing:-.025em}
.facts dl{margin:0;border-top:1px solid var(--line-2)}
.facts dl div{display:grid;grid-template-columns:minmax(96px,1fr) 3fr;gap:16px;padding:12px 0;border-bottom:1px solid var(--line)}
.facts dt{color:var(--muted)}
.facts dd{margin:0;line-height:1.5;overflow-wrap:anywhere}
.facts table{width:100%;border-collapse:collapse;border-top:1px solid var(--line-2);line-height:1.5}
.facts th,.facts td{text-align:left;vertical-align:top;padding:12px 16px 12px 0;border-bottom:1px solid var(--line);font-weight:400}
.facts thead th{color:var(--muted);font-size:12px}
.facts tbody th{font-weight:500}
.facts th a{color:var(--fg);text-underline-offset:3px}
.facts td:last-child,.facts th:last-child{padding-right:0;white-space:nowrap}
</style>
${ld.map(json).join('\n')}
</head>
<body class="ready">
<header class="wrap">
  <div class="top">
    <a class="brand" href="${homePath(lang)}">${u.brand}</a>
    <nav class="mono" aria-label="${esc(u.navLabel)}"><a href="${homePath(lang)}">${COPY[lang].home}</a></nav>
    <div class="top-right">
      <div class="lang-switch" role="group" aria-label="Idioma / Language">
        <a href="${esPath}" hreflang="es"${lang === 'es' ? ' aria-current="true"' : ''}>ES</a>
        <a href="${enPath}" hreflang="en"${lang === 'en' ? ' aria-current="true"' : ''}>EN</a>
      </div>
    </div>
  </div>
</header>
<main>
${body}
</main>
<footer><div class="wrap mono"><span>${esc(u.foot1)}</span><span>${esc(u.foot2)}</span><a href="${METHOD.path[lang]}">${METHOD.link[lang]}</a>${lang === 'en' ? '<a href="https://estimateshield.sunrisewebs.com/free-estimate-template/">Free estimate template for contractors</a>' : '<a href="https://estimateshield.sunrisewebs.com/es/plantilla-estimado-gratis/">Plantilla de estimado gratis para contratistas</a>'}</div></footer>
</body>
</html>
`
  }

  // Four related tools per page. Both lists are walked starting just after the
  // current tool and wrapping around, so the links spread across the whole
  // directory: every tool is linked from at least one other tool page (the one
  // before it in its category, or the one before it in the list), not only the
  // first few of each category.
  const after = (list, tool) => {
    const i = list.indexOf(tool)
    return [...list.slice(i + 1), ...list.slice(0, i)]
  }
  const relatedTo = (tool) => {
    const same = after(withPage.filter((t) => t.cat === tool.cat), tool)
    // Pages Google can index come first, so their links count.
    const picked = [...same.filter((t) => INDEXED.has(t.slug)), ...same.filter((t) => !INDEXED.has(t.slug))].slice(0, 3)
    const others = tool.index % Math.max(indexed.length, 1)
    for (const t of [...indexed.slice(others), ...indexed.slice(0, others)]) {
      if (t === tool) continue
      if (picked.length >= 4) break
      if (!picked.includes(t)) picked.push(t)
    }
    return picked
  }

  const toolPage = (tool, lang) => {
    const a = tool.article[lang]
    const path = toolPath(lang, tool.slug)
    const custom = SEO[lang][tool.slug]
    const title = custom ? `${custom[0]} | ${COPY[lang].site}` : COPY[lang].title(tool.name)
    const description = custom ? custom[1] : clip(a.verdict)
    const f = FACTS[lang]
    const checked = checkedOn(tool.article)
    const yesNo = (t) => (FREE[t.index] ? f.yes : f.no)
    const byline = `<p class="mono art-by">${f.by} <a href="https://sunrisewebs.com">Sunrise Digital</a>${checked ? ` · ${f.checked} <time datetime="${checked}">${longDate(checked, lang)}</time>` : ''} · <a href="${METHOD.path[lang]}">${METHOD.link[lang]}</a></p>`
    const facts = `<section class="facts"><h2>${f.title}</h2><dl><div><dt>${f.price}</dt><dd>${esc(tool.text[lang].price)}</dd></div><div><dt>${f.free}</dt><dd>${yesNo(tool)}</dd></div><div><dt>${f.cat}</dt><dd>${esc(tool.text[lang].cat)}</dd></div></dl></section>`
    const rivals = tools.filter((t) => t !== tool && t.cat === tool.cat)
    const alts = [...rivals.filter((t) => INDEXED.has(t.slug)), ...rivals.filter((t) => !INDEXED.has(t.slug))].slice(0, 4)
    const altTable = alts.length
      ? `<section class="facts"><h2>${f.alt}</h2><table><thead><tr><th scope="col">${f.tool}</th><th scope="col">${f.price}</th><th scope="col">${f.free}</th></tr></thead><tbody>${[tool, ...alts].map((t) => `<tr><th scope="row">${t === tool ? esc(t.name) : nameLink(t, lang, esc(t.name)).replace(' class="e-title-link"', '')}</th><td>${esc(t.text[lang].price)}</td><td>${yesNo(t)}</td></tr>`).join('')}</tbody></table></section>`
      : ''
    const isMuse = tool.slug === 'muse'
    const foot = isMuse
      ? `<div class="art-foot"><div><div class="code-label mono">${esc(a.codeLabel)}</div><div class="art-code">QY02JG</div></div><a class="btn btn-primary" href="https://muse.ai/join" target="_blank" rel="noopener">${esc(a.visit)} Muse ${arrow}</a></div>`
      : `<div class="art-foot"><div><div class="code-label mono">${esc(a.official || '')}</div><div class="art-code" style="font-size:clamp(1.4rem,4vw,2.2rem);color:var(--fg)">${esc(tool.name)}</div></div><a class="btn btn-primary" href="${esc(tool.url)}" target="_blank" rel="noopener">${esc(a.visit)} ${esc(tool.name)} ${arrow}</a></div>`
    const related = relatedTo(tool)
      .map((t) => `<li><a href="${toolPath(lang, t.slug)}">${esc(t.name)}</a></li>`)
      .join('')
    const hubsFor = hubList.filter((h) => (h.kind === 'group' ? h.x.cats.includes(tool.cat) : h.x.tools.includes(tool.name)))
    const inDir = hubsFor.length
      ? `<p class="art-hubs mono">${esc(HUB_COPY[lang].inDir)}: ${hubsFor.map((h) => `<a href="${hubPath(h.kind, h.x, lang)}">${esc(hubName(h.x, lang))}</a>`).join(' · ')}</p>`
      : ''
    const cmpsFor = cmpList.filter((c) => c.ta === tool || c.tb === tool)
    const inCmp = cmpsFor.length
      ? `<p class="art-hubs mono">${esc(COMPARE_COPY[lang].inDir)}: ${cmpsFor.map((c) => `<a href="${cmpPath(c, lang)}">${esc(cmpName(c))}</a>`).join(' · ')}</p>`
      : ''
    return page({
      lang,
      path,
      esPath: toolPath('es', tool.slug),
      enPath: toolPath('en', tool.slug),
      title,
      description,
      noindex: !INDEXED.has(tool.slug),
      ld: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: title,
          description,
          inLanguage: lang,
          mainEntityOfPage: `${SITE}${path}`,
          about: { '@type': 'SoftwareApplication', name: tool.name, url: tool.url, applicationCategory: tool.text[lang].cat },
          author: { '@type': 'Organization', name: 'Sunrise Digital', url: 'https://sunrisewebs.com' },
          publisher: { '@type': 'Organization', name: 'Sunrise Digital', url: 'https://sunrisewebs.com' },
          image: `${SITE}/og.png`,
          ...(checked ? { dateModified: checked } : {}),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: COPY[lang].crumb, item: `${SITE}${homePath(lang)}` },
            { '@type': 'ListItem', position: 2, name: tool.name, item: `${SITE}${path}` },
          ],
        },
      ],
      body: `<article class="article wrap">
<a class="art-back" href="${homePath(lang)}">${esc(a.back)}</a>
<p class="mono art-kick">${a.kick}</p>
<h1 class="art-title">${esc(tool.name)}</h1>
${byline}
<p class="art-verdict"><span class="vlabel">${esc(a.vlabel)}</span>${esc(a.verdict)}</p>
${facts}
<div class="art-body">${a.sections.map((s) => `<h2>${s.h}</h2>${s.ps.map((p) => `<p>${p}</p>`).join('')}`).join('')}</div>
${altTable}
${foot}
<nav class="art-related" aria-label="${COPY[lang].related}"><h2>${COPY[lang].related}</h2><ul>${related}</ul>${inDir}${inCmp}</nav>
</article>`,
    })
  }

  const itemList = (lang) => ({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: UI[lang].title,
    numberOfItems: indexed.length,
    itemListElement: indexed.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      url: `${SITE}${toolPath(lang, t.slug)}`,
    })),
  })

  const methodPage = (lang) =>
    page({
      lang,
      path: METHOD.path[lang],
      esPath: METHOD.path.es,
      enPath: METHOD.path.en,
      title: METHOD.title[lang],
      description: METHOD.description[lang],
      ld: [{ '@context': 'https://schema.org', '@type': 'AboutPage', name: METHOD.title[lang], description: METHOD.description[lang], inLanguage: lang, url: `${SITE}${METHOD.path[lang]}` }],
      body: `<article class="hub wrap">
<a class="art-back" href="${homePath(lang)}">← ${esc(HUB_COPY[lang].crumbHome)}</a>
<h1 class="art-title hub-title">${METHOD.h1[lang]}</h1>
<div class="art-body hub-intro">${METHOD.sections[lang].map(([h, ps]) => `<h2>${esc(h)}</h2>${ps.map((p) => `<p>${p}</p>`).join('')}`).join('')}</div>
</article>`,
    })

  const englishHome = page({
    lang: 'en',
    path: '/en',
    esPath: '/',
    enPath: '/en',
    title: 'AI tools for small businesses, reviewed daily | AI Tools Directory',
    description: `${TOOLS.length} AI tools for small businesses, by category, with clear pricing and an article on each one. Checked every day.`,
    ld: [itemList('en')],
    body: `<section class="wrap"><div class="index-head"><h1>AI tools for <em>small businesses</em></h1><p>${UI.en.lede}</p><nav class="tabs en-tabs" aria-label="Type of tool">${GROUPS.map((g) => `<a class="tab" href="#${groupId(g)}">${esc(g.en)}<span class="mono">${tools.filter((t) => g.cats.includes(t.cat)).length}</span></a>`).join('')}</nav></div><div class="feat">${featured('en')}</div><div class="dir">${grouped('en')}</div></section><nav class="hubs wrap" aria-labelledby="hubs-title">${homeHubs('en')}</nav>`,
  })

  // The Spanish home keeps its interactive page; it gains the same content as
  // plain HTML, real links to each article, and the tags it was missing.
  const HOME_ES = {
    title: 'Herramientas de IA para pequeños negocios: directorio con precios',
    description: `${TOOLS.length} herramientas de IA para negocios pequeños, por categoría, con precio claro y un artículo de cada una. Revisado cada día.`,
  }
  const legacyHash = `<script>(function(m){if(m)location.replace('/herramientas/'+m[1])})(location.hash.match(/^#articulo-([a-z]+)$/))</script>`
  const headExtra = [
    legacyHash,
    GSC,
    `<link rel="canonical" href="${SITE}/">`,
    alternates('/', '/en'),
    social('es', HOME_ES.title, HOME_ES.description, `${SITE}/`),
    json(itemList('es')),
  ].join('\n')
  const replaceOnce = (text, from, to) => {
    if (!text.includes(from)) throw new Error(`index.html is missing: ${from}`)
    return text.replace(from, () => to)
  }
  let home = replaceOnce(html, '</head>', `${headExtra}\n</head>`)
  // The page's own title and description are short and generic; search results
  // get a fuller version. Soft replacements: the daily review owns index.html.
  home = home
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(HOME_ES.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(HOME_ES.description)}">`)
    // The page script sets the title again on load from its own copy; keep them the same.
    .replace(/(es:\{title:)"[^"]*",meta:"[^"]*"/, (_, a) => `${a}${JSON.stringify(HOME_ES.title)},meta:${JSON.stringify(HOME_ES.description)}`)
  home = replaceOnce(home, '<div class="dir" id="dir"></div>', `<div class="dir" id="dir">${grouped('es')}</div>`)
  home = home.replace('<div class="feat" id="featured"></div>', `<div class="feat" id="featured">${featured('es')}</div>`)
  home = home.replace('<nav class="hubs wrap" id="hubs" aria-labelledby="hubs-title"></nav>', `<nav class="hubs wrap" id="hubs" aria-labelledby="hubs-title">${homeHubs('es')}</nav>`)
  // The edition date in the top bar is typed by hand; use the last review date.
  const [y, m, d] = lastmod.split('-')
  home = home.replace(/(<span class="mono ed">)[^<]*(<\/span>)/, `$1Ed. ${d}·${m}·${y.slice(2)}$2`)
  home = replaceOnce(home, '<span id="foot-2">', `<a href="/en" hreflang="en">English</a>\n    <a href="${METHOD.path.es}">${METHOD.link.es}</a>\n    <span id="foot-2">`)
  // Every article has its own page, so the home page only keeps the one its
  // script draws first. This takes about 850 KB off the page.
  const code = home.slice(home.lastIndexOf('<script>'))
  const from = code.indexOf('const ARTICLES = {')
  const to = code.indexOf('const articleEl =')
  if (from < 0 || to < from) throw new Error('ARTICLES moved')
  home = home.slice(0, home.lastIndexOf('<script>')) + code.slice(0, from) + 'const ARTICLES = {muse: ART_MUSE};\n' + code.slice(to)
  // The numbers in index.html are typed by hand and go stale between reviews;
  // the plain HTML (what search engines and the first paint see) uses the data.
  // These are soft replacements: if the markup changes, the page still ships.
  const categories = new Set(TOOLS.map((t) => t.cat)).size
  const results = (n) => `${n} ${n === 1 ? UI.es.result : UI.es.results}`
  home = home
    .replace(/(<strong id="stat-total">)[^<]*(<\/strong>)/, `$1${TOOLS.length}$2`)
    .replace(/(<strong>)[^<]*(<\/strong><span id="stat-lbl-cats">)/, `$1${categories}$2`)
    .replace(/(<span[^>]*id="count"[^>]*>)[^<]*(<\/span>)/, (_, a, b) => `${a}${results(TOOLS.length)}${b}`)
    // The "nothing found" text is filled in by the page script only when a
    // search comes up empty; left in the HTML, readers without the script see
    // it under a full list.
    .replace(/(<p id="empty-title">)[^<]*(<\/p>)/, '$1$2')
    .replace(/(<span id="empty-text">)[^<]*(<\/span>)/, '$1$2')
    .replace(/(<button type="button" id="reset">)[^<]*(<\/button>)/, '$1$2')
  if (!home.includes('#articulo-${slug}')) throw new Error('article links changed')
  home = home.replaceAll('#articulo-${slug}', '${lang==="en"?"/en/tools/":"/herramientas/"}${slug}')

  const files = new Map([
    ['index.html', home],
    ['en.html', englishHome],
    [`${METHOD.path.es.slice(1)}.html`, methodPage('es')],
    [`${METHOD.path.en.slice(1)}.html`, methodPage('en')],
  ])
  for (const h of hubList) {
    files.set(`${hubPath(h.kind, h.x, 'es').slice(1)}.html`, hubPage(h, 'es'))
    files.set(`${hubPath(h.kind, h.x, 'en').slice(1)}.html`, hubPage(h, 'en'))
  }
  for (const c of cmpList) {
    files.set(`${cmpPath(c, 'es').slice(1)}.html`, cmpPage(c, 'es'))
    files.set(`${cmpPath(c, 'en').slice(1)}.html`, cmpPage(c, 'en'))
  }
  for (const tool of withPage) {
    files.set(`herramientas/${tool.slug}.html`, toolPage(tool, 'es'))
    files.set(`en/tools/${tool.slug}.html`, toolPage(tool, 'en'))
  }

  // Every page lists its Spanish and English versions (hreflang) and the date of
  // the last review, which the daily review writes into the source sitemap.
  const pairs = [
    ['/', '/en'],
    ...hubList.map((h) => [hubPath(h.kind, h.x, 'es'), hubPath(h.kind, h.x, 'en')]),
    ...cmpList.map((c) => [cmpPath(c, 'es'), cmpPath(c, 'en')]),
    [METHOD.path.es, METHOD.path.en],
    ...indexed.map((t) => [toolPath('es', t.slug), toolPath('en', t.slug), checkedOn(t.article)]),
  ]
  const links = (es, en) =>
    [['es', es], ['en', en], ['x-default', es]]
      .map(([code, loc]) => `\n    <xhtml:link rel="alternate" hreflang="${code}" href="${SITE}${loc}"/>`)
      .join('')
  const url = (loc, es, en, date) =>
    `  <url>\n    <loc>${SITE}${loc}</loc>\n    <lastmod>${date || lastmod}</lastmod>${links(es, en)}\n  </url>`
  files.set(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pairs
      .flatMap(([es, en, date]) => [url(es, es, en, date), url(en, es, en, date)])
      .join('\n')}\n</urlset>\n`,
  )
  return files
}

const html = await readFile(join(root, 'index.html'), 'utf8')
const sourceSitemap = await readFile(join(root, 'sitemap.xml'), 'utf8').catch(() => '')
const lastmod = sourceSitemap.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] || new Date().toISOString().slice(0, 10)

await rm(dist, { recursive: true, force: true })
await mkdir(dist, { recursive: true })
for (const name of await readdir(root)) {
  if (!SKIP.has(name)) await cp(join(root, name), join(dist, name), { recursive: true })
}

let files
try {
  files = build(html, readData(html), lastmod)
} catch (error) {
  console.warn(`Publishing index.html as is: ${error.message}`)
  files = new Map([['index.html', html], ['sitemap.xml', sourceSitemap]])
}
for (const [name, content] of files) {
  const out = join(dist, name)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, content)
}
console.log(`Wrote ${files.size} files to dist/`)
