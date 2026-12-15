// Comparison pages (/comparar/<slug>, /en/compare/<slug>). Which pairs exist
// is set by COMPARE in index.html; the text a person wrote lives here, keyed by
// the same slug. [[Tool name]] becomes a link to that tool's page. Prices and
// "has a free plan" are not written here: the build reads them from TOOLS, so
// the daily review keeps them current.

export const COMPARISONS = {
  'zapier-vs-make': {
    title: {
      es: 'Zapier vs Make: cuál conviene para automatizar un negocio pequeño',
      en: 'Zapier vs Make: which one should a small business use to automate?',
    },
    description: {
      es: 'Zapier o Make para automatizar tareas de tu negocio: cómo cobra cada uno, para quién es cada uno, plan gratis, precio y cuándo elegir uno u otro.',
      en: 'Zapier or Make for automating your small business: how each one charges, who each is for, free plans, pricing, and when to pick one over the other.',
    },
    answer: {
      es: 'Si nunca has automatizado nada y tu caso es de dos o tres pasos, empieza con [[Zapier]]: se entiende en un minuto y conecta más aplicaciones. Si tus automatizaciones tienen muchos pasos o quieres ver qué pasa en cada uno, [[Make]] trae más en su plan de entrada y te enseña el recorrido en un diagrama. Ojo al comparar precios: no cuentan lo mismo.',
      en: "If you've never automated anything and your workflow is two or three steps, start with [[Zapier]]: you'll get it in a minute, and it connects to more apps. If your automations have lots of steps or you want to see what happens at each one, [[Make]] gives you more on its entry plan and shows the whole path as a diagram. Careful when comparing prices: they don't count the same thing.",
    },
    rows: [
      {
        k: { es: 'Para quién', en: 'Best for' },
        a: { es: 'Quien empieza, con automatizaciones cortas: pasar un lead del formulario al CRM.', en: 'Beginners with short automations, like sending a form lead to your CRM.' },
        b: { es: 'Quien quiere ver cada paso y monta automatizaciones con varias ramas.', en: 'People who want to see every step and build automations with branches.' },
      },
      {
        k: { es: 'Cómo cobra', en: 'How it charges' },
        a: { es: 'Por tareas: cada acción que se ejecuta cuenta.', en: 'By tasks: every action that runs counts.' },
        b: { es: 'Por créditos: cada paso de cada ejecución gasta.', en: 'By credits: every step of every run uses some.' },
      },
      {
        k: { es: 'Lo mejor', en: 'Strength' },
        a: { es: 'Lo más fácil para empezar y el catálogo de aplicaciones más grande.', en: 'The easiest start and the biggest app catalog.' },
        b: { es: 'El diagrama: cuando algo falla, ves en qué paso y con qué datos.', en: 'The diagram: when something breaks, you see which step and what data.' },
      },
      {
        k: { es: 'Lo que menos', en: 'Watch out' },
        a: { es: 'El plan gratis se queda corto en cuanto entran leads a diario.', en: 'The free plan runs out fast once leads come in daily.' },
        b: { es: 'La primera vez cuesta más: hay que entender cómo pasa cada dato.', en: 'Steeper at first: you have to learn how data moves between steps.' },
      },
    ],
    pickA: {
      es: 'Tu automatización cabe en una frase — «cuando llegue un formulario, créalo en el CRM y avísame» — y quieres tenerla funcionando hoy sin aprender nada nuevo.',
      en: 'Your automation fits in one sentence — "when a form comes in, add it to the CRM and ping me" — and you want it running today without learning anything new.',
    },
    pickB: {
      es: 'Vas a encadenar muchos pasos, necesitas condiciones o te importa revisar qué pasó en cada ejecución. Si las automatizaciones son muy largas, mira también [[n8n]], que cobra por ejecución completa.',
      en: 'You\'ll chain many steps, need conditions, or care about reviewing what happened on every run. If your automations get very long, also look at [[n8n]], which charges per full run.',
    },
  },

  'ollama-vs-lm-studio': {
    title: {
      es: 'Ollama vs LM Studio: cuál usar para tener IA local en tu negocio',
      en: 'Ollama vs LM Studio: which one to use for local AI in your business',
    },
    description: {
      es: 'Ollama o LM Studio para usar IA en tu propia computadora sin enviar tus datos: diferencias, para quién es cada uno, hardware que piden y cuál probar primero.',
      en: 'Ollama or LM Studio for running AI on your own computer without sending your data anywhere: differences, who each is for, hardware needed, and which to try first.',
    },
    answer: {
      es: 'Para casi cualquier negocio, [[LM Studio]]: es una aplicación con ventana, buscas el modelo, lo descargas y chateas sin tocar una terminal. [[Ollama]] es el motor que usan otras aplicaciones por debajo; tiene sentido si alguien de tu equipo se maneja con la terminal o quieres conectar la IA local a otras herramientas. Las dos son gratis en tu computadora y piden lo mismo: 16 GB de memoria es el mínimo cómodo.',
      en: "For almost any business, [[LM Studio]]: it's an app with a window — search for a model, download it and chat, no terminal needed. [[Ollama]] is the engine other apps run on underneath; it makes sense if someone on your team is comfortable with the terminal or you want to plug local AI into other tools. Both are free on your own computer and need about the same hardware: 16 GB of memory is the comfortable minimum.",
    },
    rows: [
      {
        k: { es: 'Para quién', en: 'Best for' },
        a: { es: 'Quien va a construir algo encima o conectar otras herramientas.', en: 'People building on top of it or connecting other tools.' },
        b: { es: 'Quien no programa y quiere chatear con un modelo local.', en: "People who don't code and want to chat with a local model." },
      },
      {
        k: { es: 'Cómo se usa', en: 'How you use it' },
        a: { es: 'Desde la terminal, y con una API local que usan otras aplicaciones.', en: 'From the terminal, plus a local API that other apps call.' },
        b: { es: 'Aplicación de escritorio; también sirve una API compatible con OpenAI.', en: 'A desktop app; it can also serve an OpenAI-compatible API.' },
      },
      {
        k: { es: 'Lo mejor', en: 'Strength' },
        a: { es: 'Es el motor que usan muchas apps por debajo; tiene nube opcional para modelos grandes.', en: 'Many apps run on it; optional cloud for models too big for your machine.' },
        b: { es: 'Chatear con un documento sin conexión, desde la propia app.', en: 'Chat with a document fully offline, right in the app.' },
      },
      {
        k: { es: 'Lo que menos', en: 'Watch out' },
        a: { es: 'No es una app terminada: alguien tiene que elegir modelo, actualizar y conectarlo.', en: "It's not a finished app: someone has to pick models, update and connect it." },
        b: { es: 'No funciona en Mac con procesador Intel.', en: "Doesn't run on Intel Macs." },
      },
    ],
    pickA: {
      es: 'Hay alguien técnico en el equipo y quieres que otras herramientas — un script, [[AnythingLLM]], tu propia aplicación — usen un modelo que corre en tu oficina.',
      en: 'Someone on your team is technical and you want other tools — a script, [[AnythingLLM]], your own app — to use a model running in your office.',
    },
    pickB: {
      es: 'Quieres probar la IA local hoy, con clics, y resumir o redactar sin que tus documentos salgan de la computadora.',
      en: 'You want to try local AI today, point and click, and summarize or draft without your documents leaving the computer.',
    },
  },

  'tally-vs-typeform': {
    title: {
      es: 'Tally vs Typeform: qué formulario conviene a un negocio pequeño',
      en: 'Tally vs Typeform: which form builder fits a small business?',
    },
    description: {
      es: 'Tally o Typeform para presupuestos, reservas y encuestas: plan gratis, cómo cobra cada uno, en qué destaca y cuándo compensa pagar.',
      en: 'Tally or Typeform for quote requests, bookings and surveys: free plans, how each one charges, where each shines, and when paying is worth it.',
    },
    answer: {
      es: 'Si el formulario solo tiene que funcionar, [[Tally]]: su plan gratis no pone tope de respuestas y ya trae lógica, pagos y subida de archivos. [[Typeform]] compensa cuando el formulario es largo y te importa que la gente llegue al final, porque pregunta de una en una; su plan gratis, en cambio, se queda en unas pocas respuestas al mes.',
      en: "If the form just has to work, [[Tally]]: its free plan doesn't cap responses and already includes logic, payments and file uploads. [[Typeform]] pays off when the form is long and you care about people finishing it, because it asks one question at a time; its free plan, though, stops at a handful of responses a month.",
    },
    rows: [
      {
        k: { es: 'Para quién', en: 'Best for' },
        a: { es: 'El negocio que recoge solicitudes y no quiere pagar por respuesta.', en: "Businesses collecting requests that don't want to pay per response." },
        b: { es: 'El negocio con formularios largos que la gente abandona.', en: 'Businesses with long forms that people abandon halfway.' },
      },
      {
        k: { es: 'Cómo cobra', en: 'How it charges' },
        a: { es: 'Por organización, no por usuario; el gratis no limita respuestas (con uso razonable).', en: 'Per organization, not per seat; free has no response cap (fair use).' },
        b: { es: 'Por respuestas al mes, compartidas entre todos tus formularios.', en: 'By responses per month, shared across all your forms.' },
      },
      {
        k: { es: 'Lo mejor', en: 'Strength' },
        a: { es: 'El plan gratis más generoso: lógica, pagos con Stripe, firmas y archivos.', en: 'The most generous free plan: logic, Stripe payments, signatures, uploads.' },
        b: { es: 'Preguntar de una en una hace que un formulario largo se sienta corto.', en: 'One question at a time makes a long form feel short.' },
      },
      {
        k: { es: 'Lo que menos', en: 'Watch out' },
        a: { es: 'En el gratis lleva su marca y no ves en qué pregunta abandonan.', en: "Free forms carry its branding and don't show where people drop off." },
        b: { es: 'Al llegar al tope de respuestas, el formulario se cierra hasta el mes siguiente.', en: 'Hit the response cap and the form closes until next month.' },
      },
    ],
    pickA: {
      es: 'Recibes solicitudes de presupuesto, inscripciones o encuestas y quieres que el formulario no se cierre nunca a mitad de mes, sin pagar.',
      en: "You get quote requests, sign-ups or surveys and want a form that never shuts off mid-month, without paying.",
    },
    pickB: {
      es: 'Tu formulario es largo, cada respuesta vale dinero y quieres saber en qué pregunta se va la gente. Si además quieres cobrar y firmar en el mismo sitio, mira [[Jotform]].',
      en: 'Your form is long, every response is worth money, and you want to know which question people quit on. If you also want payments and e-signatures in one place, look at [[Jotform]].',
    },
  },

  'mailchimp-vs-brevo': {
    title: {
      es: 'Mailchimp vs Brevo: qué email marketing sale más barato para tu negocio',
      en: 'Mailchimp vs Brevo: which email marketing tool costs less for your business?',
    },
    description: {
      es: 'Mailchimp o Brevo para el boletín de tu negocio: uno cobra por contactos y el otro por envíos. Cuál sale más barato según tu lista, plan gratis y precios.',
      en: "Mailchimp or Brevo for your business newsletter: one charges by contacts, the other by emails sent. Which costs less for your list, free plans and pricing.",
    },
    answer: {
      es: 'La diferencia está en cómo cobran: [[Mailchimp]] cobra por contactos — también los dados de baja que no archives — y [[Brevo]] por correos enviados. Con una lista grande a la que escribes poco, Brevo sale mucho más barato. Con una lista pequeña que recibe correos a menudo, la cuenta se acerca, y Mailchimp tiene a su favor ser el que más gente sabe usar.',
      en: "The difference is how they charge: [[Mailchimp]] bills by contacts — including unsubscribed ones you don't archive — and [[Brevo]] by emails sent. With a big list you email rarely, Brevo is far cheaper. With a small list that hears from you often, the math gets closer, and Mailchimp has the advantage that more people already know how to use it.",
    },
    rows: [
      {
        k: { es: 'Para quién', en: 'Best for' },
        a: { es: 'Listas pequeñas y equipos que quieren la herramienta conocida.', en: 'Small lists and teams who want the familiar tool.' },
        b: { es: 'Listas grandes que reciben un boletín de vez en cuando.', en: 'Big lists that get a newsletter now and then.' },
      },
      {
        k: { es: 'Cómo cobra', en: 'How it charges' },
        a: { es: 'Por contactos, incluidos los dados de baja que sigan en la lista.', en: 'By contacts, including unsubscribed ones still on the list.' },
        b: { es: 'Por correos enviados; el gratis tiene un tope diario.', en: 'By emails sent; the free plan has a daily cap.' },
      },
      {
        k: { es: 'Lo mejor', en: 'Strength' },
        a: { es: 'La herramienta de email que más gente sabe usar.', en: 'The email tool most people already know.' },
        b: { es: 'Guardas muchísimos contactos gratis y el plan de entrada es barato.', en: 'Store a huge number of contacts free; cheap entry plan.' },
      },
      {
        k: { es: 'Lo que menos', en: 'Watch out' },
        a: { es: 'El gratis no trae automatizaciones ni envíos programados.', en: 'The free plan has no automations or scheduled sends.' },
        b: { es: 'Si envías cada semana a toda la lista, haz la cuenta antes de pasarte.', en: 'If you email your whole list weekly, run the numbers before switching.' },
      },
    ],
    pickA: {
      es: 'Tu lista es pequeña, la limpias a menudo y quieres lo que tu equipo o tu agencia ya conocen.',
      en: 'Your list is small, you keep it clean, and you want what your team or agency already knows.',
    },
    pickB: {
      es: 'Tienes una lista grande — clientes de años — y escribes una o dos veces al mes. Si vendes por internet, compara también [[Klaviyo]]; para empezar con algo sencillo, [[MailerLite]].',
      en: 'You have a big list — years of customers — and email once or twice a month. If you sell online, also compare [[Klaviyo]]; for something simple to start with, [[MailerLite]].',
    },
  },

  'jobber-vs-housecall-pro': {
    title: {
      es: 'Jobber vs Housecall Pro: cuál elegir para tu negocio de oficios',
      en: 'Jobber vs Housecall Pro: which one for your home service business?',
    },
    description: {
      es: 'Jobber o Housecall Pro para contratistas, limpieza, climatización o fontanería: qué trae cada plan, cómo cobran por usuario y cuál conviene según tu cuadrilla.',
      en: 'Jobber or Housecall Pro for contractors, cleaning, HVAC or plumbing: what each plan includes, how they charge per user, and which fits your crew size.',
    },
    answer: {
      es: 'Los dos juntan presupuesto, agenda, factura y cobro, y ninguno tiene plan gratis: solo una prueba de 14 días. [[Jobber]] entra más barato si trabajas solo. [[Housecall Pro]] cuesta más al entrar, pero su plan básico ya trae el coste por trabajo y el libro de precios, y su plan intermedio incluye varios usuarios. Con cuadrilla, haz la cuenta por usuarios antes de elegir.',
      en: "Both combine estimates, scheduling, invoicing and payments, and neither has a free plan — just a 14-day trial. [[Jobber]] is cheaper to start if you work solo. [[Housecall Pro]] costs more up front, but its basic plan already includes job costing and a price book, and its middle plan includes several users. With a crew, do the per-user math before you pick.",
    },
    rows: [
      {
        k: { es: 'Para quién', en: 'Best for' },
        a: { es: 'El dueño que trabaja solo o con poca gente y quiere dejar el papel.', en: 'Owner-operators or small teams getting off paper.' },
        b: { es: 'La cuadrilla en la calle: rutas, GPS y cobro en la puerta del cliente.', en: "Crews in the field: routes, GPS, getting paid at the customer's door." },
      },
      {
        k: { es: 'Cómo cobra', en: 'How it charges' },
        a: { es: 'Por plan; los precios anunciados son de un usuario y suben por tramos.', en: 'Per plan; advertised prices are for one user and go up in tiers.' },
        b: { es: 'Por plan con usuarios incluidos; en el plan alto, cada usuario extra se paga.', en: 'Per plan with users included; on the top plan, extra users cost more.' },
      },
      {
        k: { es: 'Lo mejor', en: 'Strength' },
        a: { es: 'El plan de entrada más barato para empezar.', en: 'The cheapest entry plan to get started.' },
        b: { es: 'Coste por trabajo y libro de precios desde el plan básico.', en: 'Job costing and a price book from the basic plan.' },
      },
      {
        k: { es: 'Lo que menos', en: 'Watch out' },
        a: { es: 'Con cuadrilla, el precio real sube bastante sobre el anunciado.', en: 'With a crew, the real price climbs well above the headline.' },
        b: { es: 'Las promociones duran unos meses: presupuesta con el precio completo.', en: 'Promos last a few months: budget at full price.' },
      },
    ],
    pickA: {
      es: 'Trabajas solo o con un ayudante, todavía llevas los presupuestos en papel o en WhatsApp y quieres el escalón más barato para ordenarte.',
      en: "You work alone or with one helper, still do estimates on paper or by text, and want the cheapest step up to get organized.",
    },
    pickB: {
      es: 'Tienes tres o más personas en la calle y necesitas rutas, GPS y saber cuánto ganas en cada trabajo. Para cobrar en el sitio sin ninguno de los dos, [[Square]] funciona desde el móvil.',
      en: "You have three or more people in the field and need routing, GPS, and to know what you make on each job. To take payments on site without either, [[Square]] works from your phone.",
    },
  },

  'quickbooks-vs-xero': {
    title: {
      es: 'QuickBooks vs Xero: qué contabilidad elegir para un negocio pequeño',
      en: 'QuickBooks vs Xero: which accounting software for a small business?',
    },
    description: {
      es: 'QuickBooks Online o Xero para la contabilidad de tu negocio: plan gratis, usuarios, acceso del contador, precios y cuándo conviene cada uno.',
      en: 'QuickBooks Online or Xero for your small business books: free plans, users, accountant access, pricing, and when each one makes sense.',
    },
    answer: {
      es: 'Pregunta primero a tu contador: en EE. UU., [[QuickBooks Online]] es el que más contadores conocen, y elegir el mismo ahorra horas al cerrar el año. Si eliges tú, [[Xero]] incluye usuarios ilimitados en todos sus planes y deja entrar a tu contador gratis, pero cobra desde la primera factura. QuickBooks sí tiene plan gratis, aunque muy limitado y sin acceso para tu contador.',
      en: "Ask your accountant first: in the US, [[QuickBooks Online]] is the one most accountants know, and matching them saves hours at tax time. If it's your call, [[Xero]] includes unlimited users on every plan and lets your accountant in for free, but it charges from the very first invoice. QuickBooks does have a free plan, though it's very limited and doesn't let your accountant in.",
    },
    rows: [
      {
        k: { es: 'Para quién', en: 'Best for' },
        a: { es: 'El negocio cuyo contador ya trabaja en QuickBooks.', en: 'Businesses whose accountant already uses QuickBooks.' },
        b: { es: 'El negocio con varias personas que tocan las cuentas.', en: 'Businesses with several people working in the books.' },
      },
      {
        k: { es: 'Cómo cobra', en: 'How it charges' },
        a: { es: 'Por plan; el gratis limita las facturas al mes y los bancos conectados.', en: 'Per plan; the free plan limits monthly invoices and connected banks.' },
        b: { es: 'Por plan, con usuarios ilimitados; el de entrada limita las facturas al mes.', en: 'Per plan, unlimited users; the entry plan limits monthly invoices.' },
      },
      {
        k: { es: 'Lo mejor', en: 'Strength' },
        a: { es: 'Lo conoce casi cualquier contador; su IA clasifica los gastos sola.', en: 'Nearly every accountant knows it; its AI sorts expenses for you.' },
        b: { es: 'Usuarios ilimitados y conciliación automática con su IA (desde el plan Growing).', en: 'Unlimited users and automatic bank matching with its AI (Growing plan and up).' },
      },
      {
        k: { es: 'Lo que menos', en: 'Watch out' },
        a: { es: 'Para que tu contador entre hay que pagar; los descuentos duran pocos meses.', en: 'Your accountant only gets in on a paid plan; discounts last a few months.' },
        b: { es: 'Sin plan gratis y sin pago anual; la nómina va aparte.', en: 'No free plan, no annual billing; payroll is extra.' },
      },
    ],
    pickA: {
      es: 'Tu contador te lo pide, o quieres lo que más gente sabe usar en EE. UU. Si solo necesitas facturar y llevar lo básico sin pagar, mira antes [[Wave]].',
      en: "Your accountant asks for it, or you want what most people in the US know. If you only need invoicing and basic books for free, look at [[Wave]] first.",
    },
    pickB: {
      es: 'Varias personas tocan las cuentas, facturas a muchos clientes al mes y quieres que el banco se concilie solo. Si lo tuyo es sobre todo facturar por horas o proyectos, compara también [[FreshBooks]].',
      en: "Several people work in the books, you invoice lots of customers a month, and you want bank matching done for you. If you mostly bill by the hour or project, also compare [[FreshBooks]].",
    },
  },

  'chatgpt-vs-claude': {
    title: {
      es: 'ChatGPT vs Claude: cuál conviene más para el trabajo de tu negocio',
      en: 'ChatGPT vs Claude: which one is better for your small business work?',
    },
    description: {
      es: 'ChatGPT o Claude para escribir correos, presupuestos y leer contratos en tu negocio: en qué destaca cada uno, plan gratis, precios y cuál pagar.',
      en: 'ChatGPT or Claude for writing emails and estimates and reading contracts for your business: where each one shines, free plans, pricing, and which to pay for.',
    },
    answer: {
      es: 'Si solo vas a pagar uno, [[ChatGPT]] es el más completo para el trabajo escrito de cada día. [[Claude]] destaca cuando el documento es largo y un error sale caro: contratos, pólizas, propuestas. Los dos se pueden usar gratis, así que lo sensato es probar los dos con una tarea real de tu negocio antes de pagar.',
      en: "If you'll only pay for one, [[ChatGPT]] is the most complete for everyday writing work. [[Claude]] stands out when the document is long and a mistake is expensive: contracts, insurance policies, proposals. Both can be used for free, so the sensible move is to try both on a real task from your business before paying.",
    },
    rows: [
      {
        k: { es: 'Para quién', en: 'Best for' },
        a: { es: 'El negocio que quiere una sola IA para todo: correos, ideas, respuestas.', en: 'Businesses that want one AI for everything: emails, ideas, replies.' },
        b: { es: 'Quien trabaja con documentos largos o delicados.', en: 'People who work with long or sensitive documents.' },
      },
      {
        k: { es: 'Cómo cobra', en: 'How it charges' },
        a: { es: 'Gratis con límites; el escalón más barato puede mostrar anuncios.', en: 'Free with limits; the cheapest tier may show ads.' },
        b: { es: 'Gratis; el plan Pro sale más barato si pagas el año.', en: 'Free; Pro is cheaper if you pay for the year.' },
      },
      {
        k: { es: 'Lo mejor', en: 'Strength' },
        a: { es: 'El más completo para las tareas de cada día.', en: 'The most complete for everyday tasks.' },
        b: { es: 'Leer y explicar documentos largos con cuidado.', en: 'Reading and explaining long documents carefully.' },
      },
      {
        k: { es: 'Lo que menos', en: 'Watch out' },
        a: { es: 'Barato y sin anuncios a la vez, de momento, no hay.', en: 'Cheap and ad-free at the same time isn\'t an option yet.' },
        b: { es: 'Te ayuda a entender un contrato, pero no sustituye al abogado.', en: "It helps you understand a contract, but it doesn't replace a lawyer." },
      },
    ],
    pickA: {
      es: 'Quieres una sola herramienta para redactar correos, responder reseñas, preparar publicaciones y resolver dudas del día a día.',
      en: 'You want one tool to draft emails, reply to reviews, prep social posts and answer everyday questions.',
    },
    pickB: {
      es: 'Lees contratos, pólizas o propuestas largas y quieres llegar preparado. Si tu oficina ya vive en Outlook o en Gmail, mira también [[Microsoft 365 Copilot]] o [[Gemini en Google Workspace]].',
      en: 'You read contracts, policies or long proposals and want to show up prepared. If your office already runs on Outlook or Gmail, also look at [[Microsoft 365 Copilot]] or [[Gemini en Google Workspace]].',
    },
  },

  'calendly-vs-cal-com': {
    title: {
      es: 'Calendly vs Cal.com: qué agenda de citas online conviene a tu negocio',
      en: 'Calendly vs Cal.com: which online booking tool fits your business?',
    },
    description: {
      es: 'Calendly o Cal.com para que tus clientes reserven solos: plan gratis, tipos de cita, precio por persona en equipo y cuál conviene a cada negocio.',
      en: 'Calendly or Cal.com so customers can book on their own: free plans, appointment types, per-person pricing for teams, and which fits each business.',
    },
    answer: {
      es: 'Si reservas citas tú solo, [[Cal.com]]: su plan gratis no limita los tipos de cita y trae cobro con Stripe y avisos por SMS. [[Calendly]] es el más conocido y, en equipo, sale algo más barato por persona; su plan gratis, en cambio, se queda en un solo tipo de cita.',
      en: "If you book appointments on your own, [[Cal.com]]: its free plan doesn't limit appointment types and includes Stripe payments and SMS reminders. [[Calendly]] is the best known and, for teams, a bit cheaper per person; its free plan, though, stops at a single appointment type.",
    },
    rows: [
      {
        k: { es: 'Para quién', en: 'Best for' },
        a: { es: 'Equipos que quieren lo conocido y lo más sencillo.', en: 'Teams that want the familiar, simplest option.' },
        b: { es: 'Profesionales por su cuenta con varios tipos de cita.', en: 'Solo professionals with several appointment types.' },
      },
      {
        k: { es: 'Cómo cobra', en: 'How it charges' },
        a: { es: 'Por asiento: cada persona con agenda suma.', en: 'Per seat: every person with a calendar adds up.' },
        b: { es: 'Por usuario; el plan gratis es para una persona.', en: 'Per user; the free plan is for one person.' },
      },
      {
        k: { es: 'Lo mejor', en: 'Strength' },
        a: { es: 'Cualquier cliente lo entiende a la primera.', en: 'Every customer gets it the first time.' },
        b: { es: 'Gratis con tipos de cita ilimitados, cobro con Stripe y SMS.', en: 'Free with unlimited appointment types, Stripe payments and SMS.' },
      },
      {
        k: { es: 'Lo que menos', en: 'Watch out' },
        a: { es: 'El gratis solo trae un tipo de cita; algunas funciones de IA van aparte.', en: 'Free gives you one appointment type; some AI features cost extra.' },
        b: { es: 'En equipo cuesta algo más por persona que Calendly.', en: 'For teams, it costs a bit more per person than Calendly.' },
      },
    ],
    pickA: {
      es: 'Tienes un equipo que reparte citas y no necesitas reparto automático ni formularios para dirigir a cada cliente a la persona adecuada.',
      en: "You have a team taking appointments and don't need round-robin or routing forms to send each customer to the right person.",
    },
    pickB: {
      es: 'Trabajas por tu cuenta y ofreces varias clases de cita — primera visita, seguimiento, llamada corta — sin querer pagar. Si tienes un salón o un centro de estética, mira [[Fresha]].',
      en: 'You work on your own and offer several kinds of appointments — first visit, follow-up, quick call — without wanting to pay. If you run a salon or med spa, look at [[Fresha]].',
    },
  },
}

export const COMPARE_COPY = {
  es: {
    base: '/comparar',
    kick: 'Comparativa',
    short: 'La respuesta corta',
    table: 'Lado a lado',
    price: 'Precio hoy',
    free: 'Plan gratis',
    yes: 'Sí',
    no: 'No',
    pick: (name) => `Elige ${name} si…`,
    both: 'Las dos en el directorio',
    more: 'Más comparativas',
    inDir: 'Comparativas',
    readFull: (name) => `Ficha completa de ${name} →`,
    priceNote: 'Precios y planes gratis salen de las fichas, que se revisan cada mañana.',
  },
  en: {
    base: '/en/compare',
    kick: 'Comparison',
    short: 'The short answer',
    table: 'Side by side',
    price: 'Price today',
    free: 'Free plan',
    yes: 'Yes',
    no: 'No',
    pick: (name) => `Pick ${name} if…`,
    both: 'Both in the directory',
    more: 'More comparisons',
    inDir: 'Comparisons',
    readFull: (name) => `Full ${name} review →`,
    priceNote: 'Prices and free plans come from the tool pages, which are reviewed every morning.',
  },
}
