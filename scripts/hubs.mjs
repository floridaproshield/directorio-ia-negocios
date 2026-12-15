// Category and business-type pages (/categorias/…, /para/…, and their English
// versions). The tool lists come from index.html (GROUPS and TRADES), so they
// stay current with the daily review; the text here is the part a person
// wrote. [[Tool name]] becomes a link to that tool's page in the right
// language. Prices are left out on purpose: each tool's row shows the current
// one, and the daily review keeps those up to date.

export const HUBS = [
  // ---------------------------------------------------------------- groups
  {
    kind: 'group',
    id: 'asistentes',
    title: {
      es: 'Asistentes de IA para negocios: ChatGPT, Claude, Gemini y más',
      en: 'AI assistants for small business: ChatGPT, Claude, Gemini and more',
    },
    description: {
      es: 'Qué asistente de IA conviene a un negocio pequeño: ChatGPT, Claude, Copilot, Gemini, Perplexity y herramientas para escribir y traducir, con precio y plan gratis.',
      en: 'Which AI assistant fits a small business: ChatGPT, Claude, Copilot, Gemini, Perplexity, plus writing and translation tools, with pricing and free plans.',
    },
    h1: { es: 'Asistentes de IA <em>para tu negocio</em>', en: 'AI assistants <em>for your business</em>' },
    intro: {
      es: [
        'Un asistente de IA es la herramienta con la que casi todos empiezan: le escribes lo que necesitas y te devuelve un correo, un presupuesto, una respuesta a una reseña o el resumen de un documento largo. Aquí están los asistentes generales, los que buscan en la web con fuentes y los que corrigen o traducen lo que escribes.',
        'No hace falta pagar varios. Para la mayoría de negocios basta uno general y, si trabajas en dos idiomas, un traductor.',
      ],
      en: [
        "An AI assistant is where almost everyone starts: you type what you need and get back an email, an estimate, a reply to a review or a summary of a long document. This page covers the general assistants, the ones that search the web and show their sources, and the tools that clean up or translate what you write.",
        "You don't need to pay for several. Most businesses do fine with one general assistant, plus a translator if they work in two languages.",
      ],
    },
    choose: {
      es: {
        h: 'Cómo <em>elegir</em>',
        ps: [
          'Si tu oficina ya trabaja en Outlook y Teams, [[Microsoft 365 Copilot]] va dentro de lo que usas; si vive en Gmail y Google Docs, [[Gemini en Google Workspace]]. Si no estás atado a ninguno, [[ChatGPT]] es el más completo para tareas del día a día y [[Claude]] destaca con documentos largos como contratos o pólizas.',
          'Para preguntas con datos que cambian — precios de la competencia, una norma nueva — [[Perplexity]] cita sus fuentes. Si lo que quieres es preguntar sobre tus propios documentos, [[NotebookLM]] responde solo con lo que le subes. Y para un negocio bilingüe, [[DeepL]] traduce sin que suene a traducción.',
        ],
      },
      en: {
        h: 'How to <em>choose</em>',
        ps: [
          "If your office already runs on Outlook and Teams, [[Microsoft 365 Copilot]] lives inside what you use; if it runs on Gmail and Google Docs, look at [[Gemini en Google Workspace]]. If you're not tied to either, [[ChatGPT]] is the most complete for everyday tasks and [[Claude]] stands out with long documents like contracts or insurance policies.",
          "For questions where the facts change — competitor pricing, a new regulation — [[Perplexity]] cites its sources. If you want answers from your own files, [[NotebookLM]] only uses what you upload. And for a bilingual business, [[DeepL]] translates without sounding translated.",
        ],
      },
    },
  },
  {
    kind: 'group',
    id: 'organizar',
    title: {
      es: 'Automatización y productividad con IA para pequeños negocios',
      en: 'AI automation and productivity tools for small business',
    },
    description: {
      es: 'Herramientas para automatizar tareas repetidas, tomar actas de reuniones, crear formularios y organizar al equipo: Zapier, Make, n8n, Fireflies, Tally, Slack y más.',
      en: 'Tools to automate repetitive work, take meeting notes, build forms and keep your team organized: Zapier, Make, n8n, Fireflies, Tally, Slack and more.',
    },
    h1: { es: 'Automatizar y <em>organizar</em>', en: 'Automate and <em>organize</em>' },
    intro: {
      es: [
        'Aquí está lo que quita trabajo repetido: pasar los datos de un formulario a tu hoja de clientes, escribir el acta de cada reunión, cuadrar turnos por WhatsApp o perseguir quién tenía qué tarea. Son cinco familias: automatización, productividad, reuniones, formularios y gestión de equipos.',
        'La pregunta útil no es qué herramienta es mejor, sino qué tarea repites cada semana. Empieza por esa.',
      ],
      en: [
        "This is where the repetitive work goes away: copying form responses into your customer list, writing up every meeting, juggling shifts over text messages, or chasing who owns which task. There are five families here: automation, productivity, meetings, forms and team management.",
        "The useful question isn't which tool is best — it's which task you repeat every week. Start with that one.",
      ],
    },
    choose: {
      es: {
        h: 'Cómo <em>elegir</em>',
        ps: [
          'Para conectar aplicaciones, [[Zapier]] es lo más fácil para empezar, [[Make]] enseña cada paso en un diagrama y [[n8n]] sale más barato cuando los flujos son largos, aunque pide más conocimientos técnicos.',
          'Si pierdes tiempo tomando notas, [[Fireflies]], [[Otter.ai]] y [[Fathom]] entran solos a la videollamada y dejan el resumen. Para formularios, [[Tally]] es el más generoso gratis. Y si tu equipo trabaja fuera de una oficina, [[Connecteam]] y [[Homebase]] llevan turnos y fichajes desde el móvil.',
        ],
      },
      en: {
        h: 'How to <em>choose</em>',
        ps: [
          "To connect your apps, [[Zapier]] is the easiest place to start, [[Make]] shows every step in a diagram, and [[n8n]] costs less once workflows get long, though it expects more technical know-how.",
          "If note-taking eats your time, [[Fireflies]], [[Otter.ai]] and [[Fathom]] join the video call on their own and leave you a summary. For forms, [[Tally]] has the most generous free plan. And if your crew works out in the field, [[Connecteam]] and [[Homebase]] handle shifts and time clocks from a phone.",
        ],
      },
    },
  },
  {
    kind: 'group',
    id: 'marketing',
    title: {
      es: 'Herramientas de IA para marketing, redes sociales y email',
      en: 'AI marketing, social media and email tools for small business',
    },
    description: {
      es: 'Diseño, redes sociales, email marketing, boletines y SEO para el negocio que se hace su propio marketing: Canva, Buffer, Metricool, Mailchimp, Brevo, Semrush y más.',
      en: 'Design, social media, email marketing, newsletters and SEO for businesses that do their own marketing: Canva, Buffer, Metricool, Mailchimp, Brevo, Semrush and more.',
    },
    h1: { es: 'Marketing <em>y redes</em>', en: 'Marketing <em>& social</em>' },
    intro: {
      es: [
        'Para el negocio que se hace su propio marketing: el post de Instagram, el cartel de la promoción, el correo mensual a los clientes y saber por qué la competencia sale antes en Google. Aquí hay herramientas de diseño, redes sociales, email, boletines, SEO y analítica.',
        'Casi todas tienen plan gratis. El error típico es pagar por funciones que un negocio pequeño no usa: empieza gratis y paga cuando el límite te frene de verdad.',
      ],
      en: [
        "For businesses that do their own marketing: the Instagram post, the promo flyer, the monthly email to customers, and figuring out why a competitor shows up first on Google. You'll find design, social media, email, newsletter, SEO and analytics tools here.",
        "Almost all of them have a free plan. The usual mistake is paying for features a small business never touches: start free, and pay when a limit actually gets in your way.",
      ],
    },
    choose: {
      es: {
        h: 'Cómo <em>elegir</em>',
        ps: [
          'Para diseñar sin diseñador, [[Canva · Magic Studio]] o [[Adobe Express]]; para fotos de producto, [[Photoroom]]. Para programar publicaciones, [[Buffer]] alcanza gratis con pocas cuentas y [[Metricool]] añade estadísticas.',
          'En email, la diferencia está en cómo cobran: [[Mailchimp]] cobra por contactos y [[Brevo]] por envíos, así que con una lista grande y pocos envíos sale más a cuenta Brevo. Si vendes online, [[Klaviyo]] es el estándar. Y para saber por qué no sales en Google, [[Semrush]] o [[Ahrefs]].',
        ],
      },
      en: {
        h: 'How to <em>choose</em>',
        ps: [
          "To design without a designer, try [[Canva · Magic Studio]] or [[Adobe Express]]; for product photos, [[Photoroom]]. To schedule posts, [[Buffer]] is enough for free with a few accounts, and [[Metricool]] adds analytics.",
          "For email, the difference is how they charge: [[Mailchimp]] bills by contacts and [[Brevo]] by sends, so a big list that you email rarely is cheaper on Brevo. If you sell online, [[Klaviyo]] is the standard. And to find out why you're not showing up on Google, look at [[Semrush]] or [[Ahrefs]].",
        ],
      },
    },
  },
  {
    kind: 'group',
    id: 'clientes',
    title: {
      es: 'CRM, atención al cliente y citas con IA para negocios pequeños',
      en: 'CRM, customer service and booking tools with AI for small business',
    },
    description: {
      es: 'Herramientas para vender y atender: CRM, chat con IA, contestar el teléfono, mensajes de Instagram y reservas de citas. HubSpot, Zoho CRM, Tidio, Calendly y más.',
      en: 'Tools to sell and serve customers: CRM, AI chat, answering the phone, Instagram DMs and appointment booking. HubSpot, Zoho CRM, Tidio, Calendly and more.',
    },
    h1: { es: 'Clientes <em>y ventas</em>', en: 'Customers <em>& sales</em>' },
    intro: {
      es: [
        'Todo lo que pasa entre que un cliente te encuentra y te paga: apuntar el contacto, hacer seguimiento, contestar las mismas preguntas, coger el teléfono cuando estás en un trabajo y darle la cita sin diez mensajes de ida y vuelta.',
        'Aquí hay CRM, atención al cliente, mensajería, teléfono y reservas. Muchas de estas herramientas usan IA para contestar por ti: revisa siempre qué responde antes de dejarla sola con tus clientes.',
      ],
      en: [
        "Everything between a customer finding you and paying you: logging the lead, following up, answering the same questions over and over, picking up the phone while you're on a job, and booking the appointment without ten back-and-forth texts.",
        "You'll find CRM, customer service, messaging, phone and booking tools here. Many of them use AI to answer for you: always check what it says before you leave it alone with your customers.",
      ],
    },
    choose: {
      es: {
        h: 'Cómo <em>elegir</em>',
        ps: [
          'Para empezar un CRM sin pagar, [[HubSpot · Breeze / Agent Hub]] y [[Zoho CRM]] tienen versión gratis; [[Pipedrive]] es más visual si vendes por tratos. Si vendes por proyecto — bodas, eventos, consultoría —, [[HoneyBook]] junta presupuesto, contrato y cobro.',
          'Si pierdes llamadas, [[Quo (antes OpenPhone)]] te da un número de empresa y [[Bland]] o [[Vapi]] contestan con IA. Para el chat de tu web, [[Tidio]]; para los mensajes de Instagram, [[Manychat]]. Y para las citas, [[Calendly]], [[Cal.com]] o, si tienes un salón, [[Fresha]].',
        ],
      },
      en: {
        h: 'How to <em>choose</em>',
        ps: [
          "To start a CRM without paying, [[HubSpot · Breeze / Agent Hub]] and [[Zoho CRM]] both have free versions; [[Pipedrive]] is more visual if you sell through deals. If you sell by the project — weddings, events, consulting — [[HoneyBook]] puts the proposal, contract and payment together.",
          "If you're missing calls, [[Quo (antes OpenPhone)]] gives you a business number and [[Bland]] or [[Vapi]] answer with AI. For chat on your website, try [[Tidio]]; for Instagram DMs, [[Manychat]]. And for appointments, [[Calendly]], [[Cal.com]] or, if you run a salon, [[Fresha]].",
        ],
      },
    },
  },
  {
    kind: 'group',
    id: 'dinero',
    title: {
      es: 'Contabilidad, facturas, pagos y nóminas para negocios pequeños',
      en: 'Accounting, invoicing, payments and payroll for small business',
    },
    description: {
      es: 'Programas para facturar, llevar la contabilidad, cobrar con tarjeta, pagar nóminas y gestionar trabajos a domicilio: Wave, QuickBooks, Xero, Square, Stripe, Gusto, Jobber.',
      en: 'Software to invoice, keep the books, take card payments, run payroll and manage field jobs: Wave, QuickBooks, Xero, Square, Stripe, Gusto, Jobber.',
    },
    h1: { es: 'Dinero <em>y operaciones</em>', en: 'Money <em>& operations</em>' },
    intro: {
      es: [
        'El papeleo que más tiempo quita al dueño: facturar, apuntar gastos, cobrar con tarjeta, pagar al equipo y, si trabajas en casa del cliente, llevar presupuestos, agenda y cobros en un solo sitio.',
        'En contabilidad, pregunta primero a tu contador qué programa usa: si ya trabaja con uno, elegir el mismo ahorra horas y dinero al cerrar el año.',
      ],
      en: [
        "The paperwork that eats the most of an owner's time: invoicing, tracking expenses, taking card payments, paying your team, and, if you work at customers' homes, keeping estimates, scheduling and payments in one place.",
        "For accounting, ask your CPA or bookkeeper which software they use first: if they already work in one, picking the same saves hours and money at tax time.",
      ],
    },
    choose: {
      es: {
        h: 'Cómo <em>elegir</em>',
        ps: [
          'Si empiezas o eres autónomo, [[Wave]] lleva facturas y contabilidad básica gratis. [[QuickBooks Online]] es el que más contadores conocen en EE. UU., y [[Xero]] tiene usuarios ilimitados en todos sus planes. Para quitarte los recibos de encima, [[Dext]] los lee por ti.',
          'Para cobrar en persona, [[Square]] funciona desde el móvil; para cobrar online o con suscripción, [[Stripe]]. La nómina la resuelve [[Gusto]]. Y si tu negocio es de oficios a domicilio, mira [[Jobber]] y [[Housecall Pro]], que juntan presupuesto, agenda, factura y cobro.',
        ],
      },
      en: {
        h: 'How to <em>choose</em>',
        ps: [
          "If you're just starting or self-employed, [[Wave]] handles invoices and basic bookkeeping for free. [[QuickBooks Online]] is the one most US accountants know, and [[Xero]] includes unlimited users on every plan. To get rid of the receipt pile, [[Dext]] reads them for you.",
          "To take payments in person, [[Square]] works from your phone; for online payments or subscriptions, [[Stripe]]. [[Gusto]] takes care of payroll. And if you run a home-service business, look at [[Jobber]] and [[Housecall Pro]], which combine estimates, scheduling, invoicing and payments.",
        ],
      },
    },
  },
  {
    kind: 'group',
    id: 'web',
    title: {
      es: 'Crear la página web o la tienda online de tu negocio con IA',
      en: 'Build your small business website or online store with AI',
    },
    description: {
      es: 'Constructores de páginas web con IA y tiendas online para negocios pequeños: Durable, Wix, Squarespace, Framer, Webflow, Lovable, v0 y Shopify, con precios y plan gratis.',
      en: 'AI website builders and online store platforms for small business: Durable, Wix, Squarespace, Framer, Webflow, Lovable, v0 and Shopify, with pricing and free plans.',
    },
    h1: { es: 'Web y <em>tienda online</em>', en: 'Website & <em>online store</em>' },
    intro: {
      es: [
        'Hoy una página web se puede tener en una tarde: unas herramientas la generan a partir de unas preguntas, otras te dejan diseñarla bloque a bloque y otras construyen una pequeña aplicación a partir de lo que describes.',
        'Antes de elegir, piensa en quién la va a mantener. Una web que nadie actualiza pierde clientes, así que elige la que tú o tu equipo podáis cambiar sin pedir ayuda.',
      ],
      en: [
        "You can have a website up in an afternoon now: some tools generate it from a few questions, others let you design it block by block, and others build a small app from a description.",
        "Before you pick, think about who will keep it up to date. A site nobody updates loses customers, so choose one you or your team can change without calling for help.",
      ],
    },
    choose: {
      es: {
        h: 'Cómo <em>elegir</em>',
        ps: [
          'Si quieres la web ya y sin complicarte, [[Durable]] o [[Wix]] arman la primera versión por ti. Si te importa que se vea de estudio, [[Squarespace]] tiene las plantillas más cuidadas, y [[Framer]] o [[Webflow]] dan más control a cambio de más trabajo.',
          'Si necesitas algo que haga cosas — una calculadora de presupuestos, un formulario que guarde pedidos —, [[Lovable]] y [[v0]] lo construyen a partir de lo que escribes. Y para vender productos por internet, [[Shopify]] lleva catálogo, cobro, inventario y envíos.',
        ],
      },
      en: {
        h: 'How to <em>choose</em>',
        ps: [
          "If you want a site now with no fuss, [[Durable]] or [[Wix]] build the first version for you. If looking polished matters, [[Squarespace]] has the most refined templates, while [[Framer]] and [[Webflow]] give you more control in exchange for more work.",
          "If you need something that does things — a quote calculator, a form that saves orders — [[Lovable]] and [[v0]] build it from what you type. And to sell products online, [[Shopify]] handles the catalog, checkout, inventory and shipping.",
        ],
      },
    },
  },
  {
    kind: 'group',
    id: 'video',
    title: {
      es: 'Herramientas de IA para vídeo, voz y audio para negocios',
      en: 'AI video, voice and audio tools for small business',
    },
    description: {
      es: 'Editar vídeos para redes, sacar clips, grabar tu pantalla, generar voces y música con IA y grabar entrevistas: CapCut, Loom, Descript, OpusClip, ElevenLabs y más.',
      en: 'Edit videos for social media, cut clips, record your screen, generate AI voices and music, and record interviews: CapCut, Loom, Descript, OpusClip, ElevenLabs and more.',
    },
    h1: { es: 'Vídeo <em>y audio</em>', en: 'Video <em>& audio</em>' },
    intro: {
      es: [
        'El vídeo corto es donde más clientes nuevos ven a un negocio pequeño, y también lo que más tiempo cuesta hacer. Aquí hay editores, herramientas que cortan clips de un vídeo largo, grabadores de pantalla, voces y música con IA y estudios para grabar entrevistas a distancia.',
        'Ojo con los créditos: muchas de estas herramientas cobran por minuto generado, y el plan barato se acaba rápido si publicas a diario.',
      ],
      en: [
        "Short video is where most new customers see a small business, and it's also what takes the longest to make. This page covers editors, tools that cut clips from a long video, screen recorders, AI voices and music, and studios for recording remote interviews.",
        "Watch the credits: many of these tools charge per generated minute, and the cheap plan runs out fast if you post every day.",
      ],
    },
    choose: {
      es: {
        h: 'Cómo <em>elegir</em>',
        ps: [
          'Para editar el vídeo de la semana desde el móvil, [[CapCut]]; desde el navegador, [[VEED]]. Si grabas vídeos largos y quieres clips para redes, [[OpusClip]]. Para editar cortando sobre la transcripción, [[Descript]].',
          'Si explicas lo mismo muchas veces, [[Loom]] graba tu pantalla y tu voz. Para una voz profesional sin locutor, [[ElevenLabs]] o [[Murf AI]]; para música sin problemas de derechos, [[Suno]] (revisa su licencia comercial). Y para entrevistas o testimonios a distancia, [[Riverside]].',
        ],
      },
      en: {
        h: 'How to <em>choose</em>',
        ps: [
          "To edit this week's video on your phone, use [[CapCut]]; in the browser, [[VEED]]. If you record long videos and want social clips, [[OpusClip]]. To edit by cutting the transcript, [[Descript]].",
          "If you explain the same thing over and over, [[Loom]] records your screen and voice. For a professional voice without hiring talent, [[ElevenLabs]] or [[Murf AI]]; for music without copyright trouble, [[Suno]] (check its commercial license). And for remote interviews or customer testimonials, [[Riverside]].",
        ],
      },
    },
  },
  {
    kind: 'group',
    id: 'local',
    title: {
      es: 'IA local: usar inteligencia artificial sin internet y sin enviar tus datos',
      en: 'Local AI: run AI on your own computer, offline and private',
    },
    description: {
      es: 'Cómo usar IA en tu propia computadora, sin suscripción y sin que tus documentos salgan de ella: Ollama, LM Studio y AnythingLLM, con lo que necesita cada una.',
      en: 'How to run AI on your own computer, with no subscription and without your files leaving it: Ollama, LM Studio and AnythingLLM, and what hardware each one needs.',
    },
    h1: { es: 'IA <em>local</em>', en: 'Local <em>AI</em>' },
    intro: {
      es: [
        'La IA local corre en tu propia computadora: descargas un modelo abierto y lo usas sin internet, sin pagar por cada pregunta y sin que tus contratos, presupuestos o datos de clientes pasen por los servidores de nadie. Tiene sentido para despachos, clínicas o cualquier negocio que maneje información delicada.',
        'A cambio, depende de tu equipo. Los modelos que caben en una computadora normal son más pequeños que ChatGPT o Claude y responden peor en tareas difíciles. Cada ficha dice cuánta memoria y qué tarjeta gráfica necesita de verdad.',
      ],
      en: [
        "Local AI runs on your own computer: you download an open model and use it offline, without paying per question and without your contracts, estimates or customer data passing through anyone else's servers. It makes sense for law offices, clinics and any business that handles sensitive information.",
        "The trade-off is that it depends on your hardware. The models that fit on an ordinary computer are smaller than ChatGPT or Claude and do worse on hard tasks. Each tool page states how much memory and what graphics card it really needs.",
      ],
    },
    choose: {
      es: {
        h: 'Cómo <em>elegir</em>',
        ps: [
          '[[LM Studio]] es la forma más fácil de probar: buscas el modelo dentro de la aplicación, lo descargas y chateas, sin tocar una terminal. [[Ollama]] es el motor que usan otras aplicaciones por debajo; tiene sentido si alguien de tu equipo se maneja con la terminal o quieres conectarlo a otras herramientas.',
          'Si lo que quieres es preguntarle a tus propios documentos — contratos, manuales, presupuestos viejos —, [[AnythingLLM]] lo prepara sin montar nada a mano. Para probar en la nube con tus documentos antes de instalar nada, mira [[NotebookLM]].',
        ],
      },
      en: {
        h: 'How to <em>choose</em>',
        ps: [
          "[[LM Studio]] is the easiest way to try it: search for a model inside the app, download it and chat, no terminal needed. [[Ollama]] is the engine other apps run on underneath; it makes sense if someone on your team is comfortable with the terminal or you want to connect it to other tools.",
          "If what you want is to ask questions about your own documents — contracts, manuals, old estimates — [[AnythingLLM]] sets that up without building anything by hand. To try asking your documents in the cloud before installing anything, look at [[NotebookLM]].",
        ],
      },
    },
  },

  // ---------------------------------------------------------------- trades
  {
    kind: 'trade',
    id: 'oficios',
    title: {
      es: 'IA para contratistas y oficios: plomeros, electricistas, limpieza',
      en: 'AI tools for contractors and home service businesses',
    },
    description: {
      es: 'Herramientas de IA para plomeros, electricistas, pintores, limpieza y reformas: presupuestos, agenda, cobros, contestar llamadas y facturas, con precio y plan gratis.',
      en: 'AI tools for plumbers, electricians, painters, cleaners and remodelers: estimates, scheduling, payments, answering calls and invoicing, with pricing and free plans.',
    },
    h1: { es: 'IA para <em>contratistas y oficios</em>', en: 'AI for <em>contractors & trades</em>' },
    intro: {
      es: [
        'Si trabajas en casa del cliente — fontanería, electricidad, pintura, limpieza, jardinería, aire acondicionado —, el problema rara vez es el trabajo: es lo que pasa alrededor. La llamada que no coges porque estás subido a una escalera, el presupuesto que mandas tarde, la factura que se cobra a los dos meses.',
        'Estas son las herramientas del directorio que mejor encajan con ese día a día, ordenadas de las más específicas para oficios a las más generales.',
      ],
      en: [
        "If you work in customers' homes — plumbing, electrical, painting, cleaning, landscaping, HVAC — the problem is rarely the job itself. It's everything around it: the call you miss because you're up a ladder, the estimate that goes out late, the invoice that gets paid two months later.",
        "These are the tools in the directory that fit that day-to-day best, ordered from the most trade-specific to the most general.",
      ],
    },
    choose: {
      es: {
        h: 'Por dónde <em>empezar</em>',
        ps: [
          'Si todavía llevas los trabajos en papel o en WhatsApp, empieza por un programa de oficios: [[Jobber]] o [[Housecall Pro]] juntan presupuesto, agenda, factura y cobro con tarjeta. Si se te escapan llamadas, separa el número del negocio con [[Quo (antes OpenPhone)]] o deja que [[Bland]] o [[Vapi]] contesten con IA cuando no puedes.',
          'Para cobrar en el sitio, [[Square]] funciona desde el móvil. Y para escribir presupuestos o responder reseñas más rápido, cualquier asistente como [[ChatGPT]] ahorra tiempo desde el primer día.',
        ],
      },
      en: {
        h: 'Where to <em>start</em>',
        ps: [
          "If you still track jobs on paper or in text threads, start with field service software: [[Jobber]] or [[Housecall Pro]] combine estimates, scheduling, invoicing and card payments. If calls slip through, give the business its own number with [[Quo (antes OpenPhone)]], or let [[Bland]] or [[Vapi]] answer with AI when you can't.",
          "To get paid on site, [[Square]] works from your phone. And to write estimates or reply to reviews faster, an assistant like [[ChatGPT]] saves time from day one.",
        ],
      },
    },
  },
  {
    kind: 'trade',
    id: 'restaurantes',
    title: {
      es: 'IA para restaurantes y cafeterías: turnos, redes, cobros y reservas',
      en: 'AI tools for restaurants and cafes: scheduling, social media, payments',
    },
    description: {
      es: 'Herramientas de IA para restaurantes, cafeterías, bares y food trucks: turnos del personal, cobro con tarjeta, diseño del menú, redes sociales y contestar el teléfono.',
      en: 'AI tools for restaurants, cafes, bars and food trucks: staff scheduling, card payments, menu design, social media and answering the phone.',
    },
    h1: { es: 'IA para <em>restaurantes y cafeterías</em>', en: 'AI for <em>restaurants & cafes</em>' },
    intro: {
      es: [
        'En un restaurante el tiempo del dueño se va en tres sitios: cuadrar los turnos del personal, cobrar rápido y que la gente sepa qué hay hoy. La IA no cocina, pero sí puede hacerte el cartel del menú en dos minutos, programar las publicaciones de la semana y contestar el teléfono en plena hora punta.',
        'Esta lista junta las herramientas del directorio que mejor encajan con un restaurante, una cafetería, un bar o un food truck.',
      ],
      en: [
        "In a restaurant, the owner's time goes three places: building the staff schedule, taking payments fast, and letting people know what's on today. AI won't cook, but it can make the menu flyer in two minutes, schedule the week's posts and answer the phone in the middle of the rush.",
        "This list pulls together the tools in the directory that fit a restaurant, cafe, bar or food truck best.",
      ],
    },
    choose: {
      es: {
        h: 'Por dónde <em>empezar</em>',
        ps: [
          'Para los turnos y fichajes, [[Homebase]] o [[Connecteam]] sacan el horario del grupo de WhatsApp. Para cobrar en barra o en un food truck, [[Square]] funciona desde el móvil.',
          'Para el menú del día, la promoción o la historia de Instagram, [[Canva · Magic Studio]] o [[Adobe Express]]; para las fotos de los platos, [[Photoroom]]. Y para programar las publicaciones de toda la semana de una vez, [[Buffer]] o [[Metricool]].',
        ],
      },
      en: {
        h: 'Where to <em>start</em>',
        ps: [
          "For shifts and time clocks, [[Homebase]] or [[Connecteam]] get the schedule out of the group chat. To take payments at the counter or a food truck, [[Square]] works from your phone.",
          "For the daily special, the promo or the Instagram story, try [[Canva · Magic Studio]] or [[Adobe Express]]; for food photos, [[Photoroom]]. And to schedule the whole week's posts at once, [[Buffer]] or [[Metricool]].",
        ],
      },
    },
  },
  {
    kind: 'trade',
    id: 'tiendas',
    title: {
      es: 'IA para tiendas y comercio online: fotos de producto, email y ventas',
      en: 'AI tools for retail and online stores: product photos, email, sales',
    },
    description: {
      es: 'Herramientas de IA para tiendas físicas y online: montar la tienda, fotos de producto, email marketing, atención al cliente con IA, cobros y redes sociales.',
      en: 'AI tools for brick-and-mortar and online stores: building the store, product photos, email marketing, AI customer service, payments and social media.',
    },
    h1: { es: 'IA para <em>tiendas y venta online</em>', en: 'AI for <em>shops & online stores</em>' },
    intro: {
      es: [
        'Una tienda vende por lo que se ve y por lo rápido que contesta. La IA ayuda en las dos cosas: deja la foto hecha con el móvil como de catálogo, escribe la descripción del producto, manda el correo cuando alguien deja el carrito a medias y responde «¿dónde está mi pedido?» a cualquier hora.',
        'Estas son las herramientas del directorio que mejor encajan con una tienda física o una tienda online.',
      ],
      en: [
        "A store sells on how its products look and how fast it answers. AI helps with both: it turns a phone photo into a catalog shot, writes the product description, sends the email when someone abandons a cart, and answers \"where's my order?\" at any hour.",
        "These are the tools in the directory that fit a brick-and-mortar shop or an online store best.",
      ],
    },
    choose: {
      es: {
        h: 'Por dónde <em>empezar</em>',
        ps: [
          'Para montar la tienda online, [[Shopify]] lleva catálogo, cobro, inventario y envíos. Si vendes en persona, [[Square]] cobra desde el móvil y [[Stripe]] cubre los cobros online fuera de Shopify.',
          'Para las fotos, [[Photoroom]] quita el fondo y deja el producto listo. Para el correo que vende solo, [[Klaviyo]] es el estándar de las tiendas online y [[Mailchimp]] o [[MailerLite]] sirven para empezar. Y para no dejar preguntas sin contestar, [[Tidio]] o [[Intercom Fin]] responden con IA en tu web.',
        ],
      },
      en: {
        h: 'Where to <em>start</em>',
        ps: [
          "To build the online store, [[Shopify]] handles the catalog, checkout, inventory and shipping. If you sell in person, [[Square]] takes payments from your phone, and [[Stripe]] covers online payments outside Shopify.",
          "For photos, [[Photoroom]] removes the background and gets the product ready to list. For email that sells on its own, [[Klaviyo]] is the standard for online stores, and [[Mailchimp]] or [[MailerLite]] are fine to start with. And so no question goes unanswered, [[Tidio]] or [[Intercom Fin]] reply with AI on your website.",
        ],
      },
    },
  },
  {
    kind: 'trade',
    id: 'salud',
    title: {
      es: 'IA para clínicas, salones de belleza y spas: citas, llamadas y recordatorios',
      en: 'AI tools for clinics, salons and spas: booking, calls and reminders',
    },
    description: {
      es: 'Herramientas de IA para clínicas, consultorios, dentistas, peluquerías, barberías y spas: reservas online, recordatorios, contestar llamadas y mensajes, y redes sociales.',
      en: 'AI tools for clinics, dental offices, hair salons, barbershops and spas: online booking, reminders, answering calls and messages, and social media.',
    },
    h1: { es: 'IA para <em>clínicas, salones y bienestar</em>', en: 'AI for <em>clinics, salons & wellness</em>' },
    intro: {
      es: [
        'En un negocio que vive de citas, cada hueco vacío es dinero perdido. Lo que más ayuda es que el cliente pueda reservar solo, que le llegue el recordatorio y que alguien conteste el teléfono o el mensaje aunque estés con otro cliente.',
        'Estas son las herramientas del directorio que mejor encajan con clínicas, consultorios, peluquerías, barberías, centros de estética y spas. Si manejas datos de salud, comprueba en cada ficha cómo trata la información antes de meter datos de pacientes.',
      ],
      en: [
        "In an appointment-based business, every empty slot is lost money. What helps most is letting clients book on their own, sending the reminder automatically, and having someone answer the phone or the message while you're with another client.",
        "These are the tools in the directory that fit clinics, dental offices, hair salons, barbershops, med spas and day spas best. If you handle health information, check how each tool treats your data before entering anything about patients.",
      ],
    },
    choose: {
      es: {
        h: 'Por dónde <em>empezar</em>',
        ps: [
          'Si tienes un salón o un centro de estética, [[Fresha]] está hecho para eso: reservas, recordatorios y cobros. Para una consulta o un profesional por su cuenta, [[Calendly]] o [[Cal.com]] ponen tu agenda en un enlace.',
          'Si el teléfono suena mientras atiendes, [[Bland]] o [[Vapi]] contestan con IA y [[Quo (antes OpenPhone)]] separa el número del negocio del tuyo. Para los mensajes de Instagram, [[Manychat]]. Y si te preocupa la privacidad de tus documentos, [[AnythingLLM]] funciona en tu propia computadora.',
        ],
      },
      en: {
        h: 'Where to <em>start</em>',
        ps: [
          "If you run a salon or a med spa, [[Fresha]] is built for exactly that: booking, reminders and payments. For a practice or a solo professional, [[Calendly]] or [[Cal.com]] put your calendar behind a link.",
          "If the phone rings while you're with a client, [[Bland]] or [[Vapi]] answer with AI, and [[Quo (antes OpenPhone)]] keeps the business line separate from your personal one. For Instagram DMs, [[Manychat]]. And if you're worried about the privacy of your documents, [[AnythingLLM]] runs on your own computer.",
        ],
      },
    },
  },
  {
    kind: 'trade',
    id: 'oficinas',
    title: {
      es: 'IA para despachos, asesorías y agencias: documentos, reuniones y clientes',
      en: 'AI tools for law firms, accountants and agencies: documents, meetings, clients',
    },
    description: {
      es: 'Herramientas de IA para abogados, asesorías, contadores, agencias, inmobiliarias y consultores: leer contratos, actas de reuniones, propuestas, CRM y facturación.',
      en: 'AI tools for lawyers, accountants, agencies, realtors and consultants: reading contracts, meeting notes, proposals, CRM and billing.',
    },
    h1: { es: 'IA para <em>oficinas y servicios profesionales</em>', en: 'AI for <em>offices & professional services</em>' },
    intro: {
      es: [
        'En un despacho, una asesoría, una agencia o una inmobiliaria, el trabajo es sobre todo leer, escribir y reunirse. Ahí es donde la IA ahorra más horas: resumir un contrato largo, dejar el acta de la reunión hecha, preparar la propuesta y llevar a cada cliente al día.',
        'Estas son las herramientas del directorio que mejor encajan con una oficina de servicios profesionales. Con documentos confidenciales, revisa en cada ficha qué hace la herramienta con tus datos.',
      ],
      en: [
        "At a law office, an accounting firm, an agency or a real estate brokerage, the work is mostly reading, writing and meetings. That's where AI saves the most hours: summarizing a long contract, writing up the meeting, drafting the proposal and keeping each client on track.",
        "These are the tools in the directory that fit a professional services office best. With confidential documents, check each tool's page for what it does with your data.",
      ],
    },
    choose: {
      es: {
        h: 'Por dónde <em>empezar</em>',
        ps: [
          'El asistente depende de dónde trabaja tu oficina: [[Microsoft 365 Copilot]] si es Outlook y Teams, [[Gemini en Google Workspace]] si es Gmail. Para leer documentos largos, [[Claude]]; para preguntar a una carpeta de documentos tuyos, [[NotebookLM]], o [[AnythingLLM]] si no quieres que salgan de tu computadora.',
          'Para las reuniones, [[Fireflies]], [[Otter.ai]] o [[Fathom]] dejan el acta con tareas. Para enviar propuestas que se firman en el móvil, [[PandaDoc]]. Y para facturar y llevar las cuentas, [[FreshBooks]], [[QuickBooks Online]] o [[Xero]].',
        ],
      },
      en: {
        h: 'Where to <em>start</em>',
        ps: [
          "The right assistant depends on where your office works: [[Microsoft 365 Copilot]] for Outlook and Teams, [[Gemini en Google Workspace]] for Gmail. For reading long documents, [[Claude]]; for asking questions about a folder of your own files, [[NotebookLM]], or [[AnythingLLM]] if you don't want them to leave your computer.",
          "For meetings, [[Fireflies]], [[Otter.ai]] or [[Fathom]] leave you notes with action items. For proposals clients sign on their phone, [[PandaDoc]]. And for billing and bookkeeping, [[FreshBooks]], [[QuickBooks Online]] or [[Xero]].",
        ],
      },
    },
  },
]

export const HUB_COPY = {
  es: {
    groupBase: '/categorias',
    tradeBase: '/para',
    tools: 'Las herramientas',
    free: (n, total) => `${n} de ${total} tienen plan gratis.`,
    more: 'Más categorías',
    trades: 'Por tipo de negocio',
    inDir: 'En el directorio',
    crumbHome: 'Herramientas de IA',
    titleSuffix: ' | Directorio IA',
  },
  en: {
    groupBase: '/en/categories',
    tradeBase: '/en/for',
    tools: 'The tools',
    free: (n, total) => `${n} of ${total} have a free plan.`,
    more: 'More categories',
    trades: 'By type of business',
    inDir: 'In the directory',
    crumbHome: 'AI tools',
    titleSuffix: ' | AI Tools Directory',
  },
}
