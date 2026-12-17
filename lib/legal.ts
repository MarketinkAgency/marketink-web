import type { Lang } from "@/lib/copy";

/**
 * Documentos legales de MarketINK.
 *
 * Vienen de las páginas que ya existían en Shopify, reescritos para la
 * etapa nueva: agencia mundial, con las cifras del caso real cubiertas
 * por un descargo explícito y sin Shopify entre los proveedores.
 *
 * Cada línea describe lo que pasa hoy en el código (revisado el 17-dic-2026:
 * esta web, INKY y el CRM). Si cambia un proveedor, lo que se guarda o cómo
 * se cobra, se cambia aquí y se actualiza `reviewed`. El portal de clientes
 * tiene sus propios textos en marketink.app/portal/privacy y /terms.
 *
 * NO es asesoría legal. Antes de publicar conviene que un abogado en
 * Wyoming lo revise, sobre todo el punto de «sin reembolsos» frente a
 * clientes en la UE y el Reino Unido.
 */

/**
 * Un párrafo es texto, o texto en otro idioma (p. ej. la cláusula de Google,
 * que va literal en inglés también en /es). En cualquier texto,
 * `[etiqueta](https://…)` se convierte en enlace.
 */
export type Para = string | { text: string; lang: Lang };
/** `lead` va antes de la lista; `p`, después. */
export type Section = { h: string; lead?: Para[]; p?: Para[]; ul?: string[] };
export type Doc = {
  slug: string;
  title: string;
  updated: string;
  intro: string;
  sections: Section[];
};

export const LEGAL_SLUGS = ["terminos", "privacidad", "reembolsos", "aviso-legal", "contacto"] as const;
export type LegalSlug = (typeof LEGAL_SLUGS)[number];

export const entity = {
  legal: "ROCA DIGITAL LLC",
  trade: "MarketINK Agency",
  address: "1021 E Lincolnway, Suite #9463, Cheyenne, Wyoming 82001, United States",
  email: "hello@marketinkagency.com",
  law: { es: "Estado de Wyoming, Estados Unidos", en: "State of Wyoming, United States" },
  updated: { es: "3 de agosto de 2026", en: "August 3, 2026" },
  /** Términos, privacidad y reembolsos. Al publicar, poner la fecha de ese día. */
  reviewed: { es: "17 de diciembre de 2026", en: "December 17, 2026" },
};

const ES: Record<LegalSlug, Doc> = {
  terminos: {
    slug: "terminos",
    title: "Términos del servicio",
    updated: entity.reviewed.es,
    intro: `MarketINK Agency es operada por ${entity.legal}, con domicilio en ${entity.address}. Al contratar cualquier servicio de MarketINK aceptas estos términos.`,
    sections: [
      {
        h: "1. Naturaleza del servicio",
        p: [
          "MarketINK presta servicios profesionales personalizados, intangibles y basados en tiempo, orientados a generación de oportunidades y agendamiento de citas para tatuadores y estudios de tatuaje.",
          "No se entrega ningún producto físico. No hay envíos ni bienes tangibles de ningún tipo.",
          "Los servicios se contratan entre empresas. El cliente declara que contrata en el ejercicio de su actividad profesional o comercial, no como consumidor final.",
        ],
      },
      {
        h: "2. Alcance y precios",
        p: [
          "MarketINK opera con clientes en cualquier país. El alcance, la duración, la moneda y el precio de cada colaboración se acuerdan de forma individual por escrito antes de comenzar, tras una llamada de diagnóstico.",
          "Los precios de INKY y de las webs para tatuadores están publicados en sus páginas. Si contratas en línea, el importe que vale es el que Stripe te muestra antes de confirmar el pago.",
        ],
      },
      {
        h: "3. Inicio del servicio",
        p: [
          "El servicio se considera iniciado en el momento en que ocurra primero cualquiera de estos hechos: se completa la llamada de incorporación, MarketINK comienza el trabajo de configuración, o el cliente entrega los materiales de incorporación.",
        ],
      },
      {
        h: "4. Pagos y renovación",
        p: [
          "Los servicios recurrentes se facturan por adelantado y se renuevan automáticamente en la fecha acordada hasta que el cliente cancele.",
          "Los pagos se procesan a través de Stripe. MarketINK no almacena datos de tarjeta.",
          "La inversión publicitaria del cliente es independiente de los honorarios de MarketINK y se paga directamente a la plataforma correspondiente.",
        ],
      },
      {
        h: "5. Cancelación",
        p: [
          "El cliente puede cancelar en cualquier momento antes de la siguiente fecha de facturación escribiendo a " + entity.email + ".",
          "La cancelación detiene los cobros futuros. No genera reembolsos, créditos ni prorrateos del periodo en curso.",
        ],
      },
      {
        h: "5 bis. INKY: prueba gratis, cobro y cancelación",
        p: [
          "INKY es una suscripción mensual aparte de los demás servicios de MarketINK.",
          "La prueba gratis dura 7 días. Para empezarla pones tu tarjeta en Stripe, y ese día no se cobra nada.",
          "Si no cancelas, el día 8 se hace el primer cobro, por el precio del plan que elegiste. Después se renueva solo cada mes hasta que canceles.",
          "Para cancelar, escribe a " + entity.email + ". Si lo haces antes del día 8, no se te cobra. Si lo haces después, INKY sigue activo hasta que termine el mes pagado, y ese mes no se devuelve.",
          "Cada plan cubre un número máximo de clientes atendidos al mes, que ves al elegirlo. Al llegar a ese límite, INKY puede dejar de responder hasta que lo amplíes.",
        ],
      },
      {
        h: "6. Sin garantía de resultados",
        p: [
          "MarketINK no garantiza reservas, oportunidades, ingresos, tasas de conversión ni retorno de la inversión.",
          "Los resultados de marketing dependen de factores fuera del control de MarketINK, entre ellos la ciudad, el estilo, los precios, el portafolio, la disponibilidad de agenda, la capacidad de respuesta del cliente, el presupuesto publicitario y las políticas de las plataformas.",
        ],
      },
      {
        h: "6 bis. INKY: qué hace la IA y sus límites",
        ul: [
          "INKY es inteligencia artificial, no una persona. Puede equivocarse u omitir algo.",
          "Responde con los datos que le da el negocio. El negocio debe mantenerlos al día, revisar las conversaciones y confirmar precios y citas. Puede pausar a INKY y responder a mano.",
          "El negocio responde ante sus clientes por lo que ofrece, por tener permiso para tratar sus datos y por avisarles de que los atiende un asistente de IA cuando la ley lo pida.",
          "Los depósitos se pagan al negocio, no a MarketINK.",
          "INKY no da consejo médico ni legal y no es un servicio de emergencias. Si alguien está en peligro, hay que llamar al número de emergencias de su país.",
          "INKY depende de Instagram, WhatsApp, Google y los proveedores de IA. Puede haber interrupciones.",
        ],
      },
      {
        h: "7. Cifras publicadas",
        p: [
          "Las cifras que aparecen en esta web corresponden a resultados reales de clientes concretos, redondeados, y se publican con su autorización.",
          "No son promedios, no son proyecciones y no representan lo que cualquier cliente vaya a obtener. Tu resultado será distinto.",
        ],
      },
      {
        h: "8. Responsabilidades del cliente",
        ul: [
          "Entregar accesos, materiales e información veraz en tiempo razonable.",
          "Responder a las oportunidades generadas y mantener su agenda actualizada.",
          "Cumplir las normas de las plataformas que utilice, incluidas las de Meta.",
          "Contar con los permisos necesarios sobre las imágenes y contenidos que aporte.",
        ],
      },
      {
        h: "9. Propiedad intelectual",
        p: [
          "El cliente conserva la titularidad de sus marcas, imágenes y obra. MarketINK conserva la titularidad de sus metodologías, plantillas, guiones y sistemas internos.",
          "Salvo pacto en contrario por escrito, MarketINK puede mencionar la colaboración y mostrar resultados de forma anónima con fines comerciales.",
        ],
      },
      {
        h: "10. Confidencialidad",
        p: [
          "Ambas partes tratarán como confidencial la información comercial no pública a la que accedan durante la colaboración.",
        ],
      },
      {
        h: "11. Límite de responsabilidad",
        p: [
          "En la máxima medida permitida por la ley, la responsabilidad total de MarketINK no excederá el importe pagado por el cliente en los treinta (30) días inmediatamente anteriores al hecho que origine la reclamación.",
          "MarketINK no responde por daños indirectos, lucro cesante ni pérdida de oportunidades.",
        ],
      },
      {
        h: "12. Tiempos de respuesta",
        p: [
          "MarketINK procura responder las comunicaciones dentro de tres (3) días hábiles estadounidenses. No es un plazo garantizado.",
        ],
      },
      {
        h: "13. Suspensión y terminación",
        p: [
          "MarketINK puede suspender o terminar el servicio ante impago, uso indebido, conducta abusiva o incumplimiento de estos términos.",
        ],
      },
      {
        h: "14. Ley aplicable",
        p: [
          `Estos términos se rigen por las leyes del ${entity.law.es}, sin atender a normas de conflicto de leyes. Cualquier controversia se someterá a los tribunales competentes de dicha jurisdicción.`,
        ],
      },
      {
        h: "15. Cambios",
        p: [
          "MarketINK puede modificar estos términos. La versión vigente es la publicada en esta página. El uso continuado del servicio implica su aceptación.",
        ],
      },
    ],
  },

  privacidad: {
    slug: "privacidad",
    title: "Política de privacidad",
    updated: entity.reviewed.es,
    intro: `Esta política explica qué datos trata ${entity.legal} (MarketINK Agency) y con qué finalidad. Aplica a visitantes de la web, clientes, prospectos y personas que interactúan con nuestros formularios, campañas o herramientas.`,
    sections: [
      {
        h: "1. Responsable",
        p: [
          `${entity.legal}, ${entity.address}. Contacto: ${entity.email}.`,
          "Esta política cubre esta web, INKY y marketink.app, nuestro sistema interno de clientes y prospectos. El portal de clientes tiene la suya: [marketink.app/portal/privacy](https://marketink.app/portal/privacy).",
        ],
      },
      {
        h: "2. Datos que recogemos",
        ul: [
          "Datos que nos facilitas: nombre, correo, nombre del negocio, usuario de Instagram, teléfono y datos de facturación.",
          "Datos de campañas: nombre y datos de contacto de las personas que responden a los anuncios.",
          "Datos técnicos automáticos: dirección IP, tipo de dispositivo, navegador, páginas visitadas y URL de procedencia.",
          "Datos de la llamada que agendas: nombre, correo, fecha, hora y lo que escribas en el calendario.",
          "Datos públicos de tatuadores y estudios: nombre, ciudad, usuario de Instagram, web, ficha de Google Maps, idioma probable y lo que su perfil muestra en público. Los usamos para contactarlos y para preparar auditorías.",
          "Contenido de conversaciones gestionadas por nosotros o por INKY en los canales que el cliente autorice, incluidas las fotos que se envían.",
        ],
      },
      {
        h: "3. Para qué los usamos",
        ul: [
          "Prestar el servicio contratado y configurar el CRM.",
          "Agendar y gestionar llamadas y citas.",
          "Responder consultas, contactar a prospectos, preparar auditorías y hacer seguimiento comercial.",
          "Medir y optimizar campañas publicitarias.",
          "Procesar pagos y cumplir obligaciones contables.",
        ],
      },
      {
        h: "4. No vendemos datos personales",
        p: ["MarketINK no vende ni alquila datos personales a terceros."],
      },
      {
        h: "5. Cookies y medición",
        p: [
          "Este sitio puede usar herramientas de medición para entender qué campañas generan consultas reales, y el calendario de Calendly para agendar llamadas. Todas pueden usar sus propias cookies.",
          "Nada de eso se carga hasta que aceptas. Al entrar por primera vez verás un aviso con dos opciones: aceptar, o quedarte solo con lo estrictamente necesario para que la web funcione. Si eliges lo segundo, el calendario se carga únicamente si pulsas el botón para verlo.",
          "Puedes cambiar de opinión cuando quieras con «Cambiar cookies», al pie de la página. Si dejas de aceptar, borramos las cookies de medición de este sitio. Las que Calendly, Meta o Google hayan guardado en sus propios dominios se borran desde tu navegador.",
          "Tu elección se guarda en tu navegador, no en una cookie.",
        ],
        ul: [
          "Meta Pixel — mide qué anuncios de Instagram y Facebook terminan en una consulta, y permite mostrar anuncios a quien ya visitó la web.",
          "Google Analytics 4 — mide páginas vistas, procedencia del tráfico y comportamiento agregado. Con anonimización de IP activada.",
          "Google Tag Manager — el servicio de Google desde el que se carga Google Analytics.",
          "Calendly — muestra el calendario y recibe los datos que escribas al agendar.",
        ],
      },
      {
        h: "5 bis. Publicidad personalizada",
        p: [
          "Si aceptas la medición, Meta puede usar tu visita para mostrarte anuncios de MarketINK más adelante. Puedes desactivarlo desde la configuración de anuncios de tu cuenta de Meta, y desde los ajustes de tu dispositivo.",
          "MarketINK no cruza estos datos con tu nombre ni con tu correo salvo que tú nos los facilites en un formulario o al agendar una llamada.",
        ],
      },
      {
        h: "6. Proveedores que tratan datos por nuestra cuenta",
        ul: [
          "Stripe — cobros y facturación.",
          "Calendly — agendamiento de llamadas.",
          "Supabase — base de datos de marketink.app y de INKY: prospectos, clientes, citas y conversaciones.",
          "Vercel — alojamiento de esta web, de marketink.app y de INKY.",
          "Meta Platforms — publicidad, y mensajería de Instagram y WhatsApp.",
          "Google — nuestro correo, analítica, Google Maps para encontrar estudios, y Google Calendar de los negocios que lo conectan a INKY.",
          "Anthropic (Claude) — IA de INKY: procesa el texto y las fotos de las conversaciones. También redacta borradores de nuestros primeros mensajes a prospectos.",
          "OpenAI — IA de respaldo de INKY, con los mismos datos, cuando Claude no responde.",
          "Resend — envío de correos automáticos.",
        ],
        p: ["Cada proveedor trata los datos conforme a sus propias políticas."],
      },
      {
        h: "7. Transferencias internacionales",
        p: [
          "MarketINK opera desde Estados Unidos y trabaja con clientes en distintos países. Al contratar el servicio o enviarnos tus datos, aceptas que puedan tratarse en Estados Unidos y en los países donde operen nuestros proveedores.",
        ],
      },
      {
        h: "8. Conservación",
        ul: [
          "Registros de facturación: hasta 7 años, por obligación contable.",
          "Datos de marketing: hasta que retires el consentimiento o te des de baja.",
          "Prospectos, clientes y citas en marketink.app: mientras sea razonablemente necesario para la relación comercial.",
          "Mensajes, fotos y citas de INKY: hoy no se borran solos. Se guardan mientras el negocio use INKY y después, hasta que el negocio o la persona que escribió pida borrarlos.",
        ],
        p: ["Puedes pedir que los borremos antes, como se explica en las secciones 9 y 10."],
      },
      {
        h: "9. Tus derechos",
        p: [
          "Puedes solicitar acceso, corrección, supresión, limitación del tratamiento, portabilidad u oposición escribiendo a " +
            entity.email +
            ". Podemos pedirte que acredites tu identidad antes de atender la solicitud.",
          "Si resides en la Unión Europea o el Reino Unido, estos derechos te asisten conforme al RGPD. Si resides en California, puedes ejercer los derechos previstos en la CCPA/CPRA, incluido el derecho a saber y a solicitar la supresión.",
        ],
      },
      {
        h: "10. Datos de Instagram e INKY",
        p: [
          "Si conectaste tu cuenta de Instagram a INKY y quieres que borremos tus datos, escribe a " +
            entity.email +
            " con el asunto «Data Deletion Request», indicando tu usuario de Instagram y el correo asociado.",
          "Eliminaremos los datos de conexión almacenados, los tokens de acceso, los registros de mensajes y la información de cuenta relacionada en un plazo de 7 días hábiles, salvo lo que debamos conservar por obligación legal o por seguridad.",
        ],
      },
      {
        h: "10 bis. INKY",
        lead: [
          "INKY es el asistente de IA de MarketINK. Atiende, a nombre de los negocios que lo conectan, los mensajes que esos negocios reciben por Instagram y WhatsApp. Para hacerlo procesa estos datos:",
        ],
        ul: [
          "Los mensajes de Instagram y WhatsApp que reciben los negocios conectados, y las fotos que llegan en ellos. INKY no escucha notas de voz.",
          "El nombre y el usuario del perfil de quien escribe.",
          "Si el negocio conecta Google Calendar, los eventos de su calendario, para ver qué horarios están ocupados y crear citas.",
        ],
        p: [
          "INKY usa estos datos solo para responder, calificar y agendar a nombre del negocio. El negocio puede ver las conversaciones, y nuestro equipo también, para dar soporte y corregir errores.",
          "Para preparar cada respuesta, el texto de la conversación y las fotos se envían a Claude, de Anthropic. Si Claude no responde, pueden enviarse a OpenAI. La IA puede equivocarse: si algo no cuadra, pide hablar con una persona del negocio.",
          "MarketINK también usa INKY en sus propios mensajes: si nos escribes por Instagram o WhatsApp, puede responderte este asistente de IA.",
          "Si escribiste a un negocio que usa INKY, puedes pedirnos a nosotros o a ese negocio que se borren tus mensajes.",
          "Para pedir la eliminación de tus datos de INKY, entra en [https://inky.marketink.app/data-deletion](https://inky.marketink.app/data-deletion). También puedes escribirnos como se indica en la sección 10.",
          {
            lang: "en",
            text: "INKY's use and transfer of information received from Google APIs will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.",
          },
        ],
      },
      {
        h: "11. Menores",
        p: ["El servicio no está dirigido a menores de 18 años y no recogemos sus datos de forma consciente."],
      },
      {
        h: "12. Cambios",
        p: ["Publicaremos cualquier cambio en esta página, actualizando la fecha de revisión."],
      },
    ],
  },

  reembolsos: {
    slug: "reembolsos",
    title: "Política de reembolsos",
    updated: entity.reviewed.es,
    intro: `MarketINK Agency, operada por ${entity.legal}, presta exclusivamente servicios digitales y profesionales. No comercializa productos físicos ni realiza envíos.`,
    sections: [
      {
        h: "1. Pagos finales",
        p: [
          "Todos los pagos realizados a MarketINK son finales y no reembolsables. Esto incluye cuotas recurrentes, cuotas de configuración, trabajo de implementación y sesiones de consultoría.",
        ],
      },
      {
        h: "2. Por qué",
        p: [
          "Una vez comienza la incorporación, se realiza la llamada de estrategia o se otorgan accesos, el servicio se considera prestado. El tiempo de trabajo y los recursos asignados no son recuperables.",
        ],
      },
      {
        h: "3. Suscripciones",
        p: [
          "Las suscripciones se renuevan automáticamente. La cancelación detiene los cobros futuros pero no genera reembolsos, créditos ni prorrateos del periodo ya facturado.",
          "Para cancelar, escribe a " + entity.email + " antes de la siguiente fecha de facturación.",
          "INKY empieza con 7 días gratis. Si cancelas antes del día 8, no se te cobra nada.",
        ],
      },
      {
        h: "4. Resultados",
        p: [
          "MarketINK no garantiza reservas, oportunidades, ingresos, tasas de conversión ni retorno de la inversión. La ausencia de un resultado esperado no da derecho a reembolso.",
        ],
      },
      {
        h: "5. Inversión publicitaria",
        p: [
          "El presupuesto de publicidad lo paga el cliente directamente a la plataforma y es independiente de los honorarios de MarketINK. MarketINK no reembolsa inversión publicitaria.",
        ],
      },
      {
        h: "6. Contracargos",
        p: [
          "Si tienes un problema con un cobro, escríbenos primero. Iniciar un contracargo sin haber intentado resolverlo por contacto directo constituye un incumplimiento de los términos del servicio.",
        ],
      },
      {
        h: "7. Excepciones legales",
        p: [
          "Nada en esta política limita los derechos que la ley aplicable te reconozca de forma imperativa.",
        ],
      },
    ],
  },

  "aviso-legal": {
    slug: "aviso-legal",
    title: "Aviso legal",
    updated: entity.updated.es,
    intro: `Información legal sobre ${entity.trade}, operada por ${entity.legal}.`,
    sections: [
      {
        h: "Identificación",
        p: [`${entity.legal}, sociedad constituida en Wyoming, Estados Unidos.`, entity.address, entity.email],
      },
      {
        h: "Descargo sobre resultados",
        p: [
          "MarketINK presta servicios de marketing y agendamiento comercial. No es un plan de ingresos garantizados ni una oportunidad de inversión.",
          "Las cifras y ejemplos publicados en este sitio corresponden a clientes concretos, están redondeados y se comparten con su autorización. No son promedios ni proyecciones, y no deben interpretarse como una previsión de lo que un cliente vaya a obtener.",
          "El resultado de cualquier estrategia de marketing depende de la ciudad, el estilo, los precios, el portafolio, la disponibilidad de agenda, la capacidad de respuesta, el presupuesto publicitario y las políticas de las plataformas.",
        ],
      },
      {
        h: "Solicitud de eliminación de datos de Instagram",
        p: [
          "Si conectaste tu cuenta de Instagram a INKY y quieres que borremos tus datos, escribe a " +
            entity.email +
            " con el asunto «Data Deletion Request». Indica tu usuario de Instagram y el correo asociado.",
          "Eliminaremos los datos de conexión almacenados, los tokens de acceso, los registros de mensajes y la información de cuenta relacionada en un plazo de 7 días hábiles, salvo lo que debamos conservar por obligación legal o por seguridad.",
        ],
      },
      {
        h: "Marcas y contenidos",
        p: [
          "Las marcas, nombres comerciales y contenidos de terceros que aparezcan en este sitio pertenecen a sus respectivos titulares.",
          "Las imágenes de tatuajes se publican con permiso de sus autores. Solo se nombra a los artistas que lo han autorizado.",
          "MarketINK no está afiliada, patrocinada ni respaldada por Meta Platforms, Google, Stripe ni ninguna otra plataforma mencionada.",
        ],
      },
      {
        h: "Enlaces externos",
        p: [
          "Este sitio puede enlazar a páginas de terceros. MarketINK no controla su contenido ni responde por él.",
        ],
      },
    ],
  },

  contacto: {
    slug: "contacto",
    title: "Información de contacto",
    updated: entity.updated.es,
    intro: `${entity.trade} es operada por ${entity.legal}.`,
    sections: [
      { h: "Domicilio", p: [entity.address] },
      { h: "Correo", p: [entity.email] },
      {
        h: "Horario",
        p: [
          "MarketINK opera en días hábiles de Estados Unidos. Los tiempos de respuesta pueden variar en festivos o circunstancias excepcionales.",
        ],
      },
      {
        h: "Atención",
        p: [
          "Atendemos todas las consultas por correo, incluidas las de facturación, cancelación y privacidad. Procuramos responder dentro de tres días hábiles.",
          "Para solicitudes formales podemos pedirte que acredites tu identidad.",
        ],
      },
      {
        h: "Sin oficina de atención presencial",
        p: [
          "Los servicios de MarketINK se prestan de forma digital. No hay oficina física para visitas de clientes.",
        ],
      },
    ],
  },
};

const EN: Record<LegalSlug, Doc> = {
  terminos: {
    slug: "terminos",
    title: "Terms of Service",
    updated: entity.reviewed.en,
    intro: `MarketINK Agency is operated by ${entity.legal}, located at ${entity.address}. By engaging any MarketINK service you agree to these terms.`,
    sections: [
      {
        h: "1. Nature of the service",
        p: [
          "MarketINK provides customized, non-tangible, time-based professional services designed to support lead generation and booking outcomes for tattoo artists and studios.",
          "No physical product is delivered. There is no shipping and there are no tangible goods of any kind.",
          "Services are contracted business to business. The client represents that it is contracting in the course of its trade or profession, not as a consumer.",
        ],
      },
      {
        h: "2. Scope and pricing",
        p: [
          "MarketINK works with clients in any country. Scope, duration, currency and price are agreed individually and in writing before work begins, following a diagnostic call.",
          "Prices for INKY and for tattoo artist websites are published on their own pages. If you sign up online, the amount that applies is the one Stripe shows you before you confirm the payment.",
        ],
      },
      {
        h: "3. When service begins",
        p: [
          "Service is deemed to have commenced upon whichever happens first: completion of the onboarding call, MarketINK initiating setup work, or the client submitting onboarding materials.",
        ],
      },
      {
        h: "4. Payment and renewal",
        p: [
          "Recurring services are billed in advance and renew automatically on the agreed date until the client cancels.",
          "Payments are processed through Stripe. MarketINK does not store card data.",
          "Client advertising budget is separate from MarketINK fees and is paid directly to the relevant platform.",
        ],
      },
      {
        h: "5. Cancellation",
        p: [
          "The client may cancel at any time before the next billing date by writing to " + entity.email + ".",
          "Cancellation stops future billing only. It does not result in refunds, credits or prorations of the current period.",
        ],
      },
      {
        h: "5b. INKY: free trial, billing and cancellation",
        p: [
          "INKY is a monthly subscription, separate from MarketINK's other services.",
          "The free trial lasts 7 days. To start it you add your card in Stripe, and nothing is charged that day.",
          "If you don't cancel, the first charge is made on day 8, at the price of the plan you chose. After that it renews automatically every month until you cancel.",
          "To cancel, write to " + entity.email + ". If you do it before day 8, you are not charged. If you do it later, INKY stays active until the month you paid for ends, and that month is not refunded.",
          "Each plan covers a maximum number of customers served per month, shown when you choose it. Once you reach that limit, INKY may stop replying until you raise it.",
        ],
      },
      {
        h: "6. No guarantee of results",
        p: [
          "MarketINK does not guarantee bookings, leads, revenue, conversion rates or return on investment.",
          "Marketing outcomes depend on factors outside MarketINK's control, including city, style, pricing, portfolio, calendar availability, client responsiveness, advertising budget and platform policies.",
        ],
      },
      {
        h: "6b. INKY: what the AI does and its limits",
        ul: [
          "INKY is artificial intelligence, not a person. It can make mistakes or leave something out.",
          "It replies with the information the business gives it. The business must keep that information current, review the conversations and confirm prices and appointments. It can pause INKY and reply by hand.",
          "The business is responsible to its own customers for what it offers, for having permission to process their data and for telling them that an AI assistant is replying where the law requires it.",
          "Deposits are paid to the business, not to MarketINK.",
          "INKY gives no medical or legal advice and is not an emergency service. If someone is in danger, call the emergency number in their country.",
          "INKY depends on Instagram, WhatsApp, Google and the AI providers. There can be outages.",
        ],
      },
      {
        h: "7. Published figures",
        p: [
          "Figures shown on this website reflect real results from specific clients, rounded, and are published with their permission.",
          "They are not averages, not projections, and do not represent what any client will achieve. Your result will differ.",
        ],
      },
      {
        h: "8. Client responsibilities",
        ul: [
          "Provide access, materials and accurate information within a reasonable time.",
          "Respond to the opportunities generated and keep the calendar current.",
          "Comply with the rules of the platforms used, including Meta's.",
          "Hold the necessary rights to any images and content supplied.",
        ],
      },
      {
        h: "9. Intellectual property",
        p: [
          "The client retains ownership of its brand, images and artwork. MarketINK retains ownership of its methodologies, templates, scripts and internal systems.",
          "Unless otherwise agreed in writing, MarketINK may reference the engagement and present anonymized results for commercial purposes.",
        ],
      },
      {
        h: "10. Confidentiality",
        p: [
          "Both parties will treat as confidential any non-public commercial information accessed during the engagement.",
        ],
      },
      {
        h: "11. Limitation of liability",
        p: [
          "To the maximum extent permitted by law, MarketINK's total liability shall not exceed the amount paid by the client in the thirty (30) days immediately preceding the event giving rise to the claim.",
          "MarketINK is not liable for indirect damages, lost profits or lost opportunities.",
        ],
      },
      {
        h: "12. Response times",
        p: [
          "MarketINK aims to respond to communications within three (3) U.S. business days. This is a target, not a guarantee.",
        ],
      },
      {
        h: "13. Suspension and termination",
        p: [
          "MarketINK may suspend or terminate service for non-payment, misuse, abusive conduct or breach of these terms.",
        ],
      },
      {
        h: "14. Governing law",
        p: [
          `These terms are governed by the laws of the ${entity.law.en}, without regard to conflict of law rules. Any dispute shall be submitted to the competent courts of that jurisdiction.`,
        ],
      },
      {
        h: "15. Changes",
        p: [
          "MarketINK may amend these terms. The version published on this page is the one in force. Continued use of the service constitutes acceptance.",
        ],
      },
    ],
  },

  privacidad: {
    slug: "privacidad",
    title: "Privacy Policy",
    updated: entity.reviewed.en,
    intro: `This policy explains what data ${entity.legal} (MarketINK Agency) processes and why. It applies to website visitors, clients, prospects and anyone interacting with our forms, campaigns or tools.`,
    sections: [
      {
        h: "1. Controller",
        p: [
          `${entity.legal}, ${entity.address}. Contact: ${entity.email}.`,
          "This policy covers this website, INKY and marketink.app, our internal system for clients and prospects. The client portal has its own: [marketink.app/portal/privacy](https://marketink.app/portal/privacy).",
        ],
      },
      {
        h: "2. Data we collect",
        ul: [
          "Data you provide: name, email, business name, Instagram handle, phone and billing details.",
          "Campaign data: name and contact details of people who respond to ads.",
          "Automatic technical data: IP address, device type, browser, pages visited and referring URLs.",
          "Details of the call you book: name, email, date, time and whatever you write in the calendar.",
          "Public data about tattoo artists and studios: name, city, Instagram handle, website, Google Maps listing, likely language and what their profile shows publicly. We use it to contact them and to prepare audits.",
          "Content of conversations handled by us or by INKY on the channels the client authorizes, including the photos people send.",
        ],
      },
      {
        h: "3. How we use it",
        ul: [
          "Deliver the contracted service and configure the CRM.",
          "Schedule and manage calls and appointments.",
          "Answer inquiries, contact prospects, prepare audits and follow up commercially.",
          "Measure and optimize advertising campaigns.",
          "Process payments and meet accounting obligations.",
        ],
      },
      { h: "4. We do not sell personal data", p: ["MarketINK does not sell or rent personal data to third parties."] },
      {
        h: "5. Cookies and measurement",
        p: [
          "This site may use measurement tools to understand which campaigns generate real inquiries, and the Calendly calendar to book calls. All of them may use their own cookies.",
          "None of that loads until you accept. On your first visit you'll see a notice with two options: accept, or keep only what is strictly necessary for the site to work. If you choose the latter, the calendar loads only if you press the button to see it.",
          "You can change your mind at any time with “Cookie settings”, at the bottom of the page. If you stop accepting, we delete this site's measurement cookies. Any that Calendly, Meta or Google stored on their own domains have to be deleted from your browser.",
          "Your choice is stored in your browser, not in a cookie.",
        ],
        ul: [
          "Meta Pixel — measures which Instagram and Facebook ads end in an inquiry, and allows showing ads to people who already visited the site.",
          "Google Analytics 4 — measures page views, traffic sources and aggregate behaviour. With IP anonymization enabled.",
          "Google Tag Manager — the Google service that Google Analytics is loaded from.",
          "Calendly — shows the calendar and receives the details you enter when booking.",
        ],
      },
      {
        h: "5b. Personalized advertising",
        p: [
          "If you accept measurement, Meta may use your visit to show you MarketINK ads later. You can turn this off from your Meta account's ad settings, and from your device settings.",
          "MarketINK does not link this data to your name or email unless you provide them in a form or when booking a call.",
        ],
      },
      {
        h: "6. Processors acting on our behalf",
        ul: [
          "Stripe — payments and billing.",
          "Calendly — call scheduling.",
          "Supabase — database for marketink.app and INKY: prospects, clients, appointments and conversations.",
          "Vercel — hosting for this website, marketink.app and INKY.",
          "Meta Platforms — advertising, and Instagram and WhatsApp messaging.",
          "Google — our email, analytics, Google Maps to find studios, and Google Calendar for the businesses that connect it to INKY.",
          "Anthropic (Claude) — INKY's AI: it processes the text and photos in conversations. It also drafts our first messages to prospects.",
          "OpenAI — INKY's backup AI, with the same data, when Claude doesn't respond.",
          "Resend — sending automatic emails.",
        ],
        p: ["Each processor handles data under its own policies."],
      },
      {
        h: "7. International transfers",
        p: [
          "MarketINK operates from the United States and works with clients in multiple countries. By engaging the service or submitting your data, you accept that it may be processed in the United States and in the countries where our processors operate.",
        ],
      },
      {
        h: "8. Retention",
        ul: [
          "Billing records: up to 7 years, for accounting compliance.",
          "Marketing data: until you withdraw consent or unsubscribe.",
          "Prospects, clients and appointments in marketink.app: as long as reasonably necessary for the commercial relationship.",
          "INKY messages, photos and appointments: today they are not deleted automatically. They are kept while the business uses INKY and afterwards, until the business or the person who wrote asks for deletion.",
        ],
        p: ["You can ask us to delete them sooner, as explained in sections 9 and 10."],
      },
      {
        h: "9. Your rights",
        p: [
          "You may request access, correction, deletion, restriction of processing, portability or objection by writing to " +
            entity.email +
            ". We may ask you to verify your identity before acting on the request.",
          "If you reside in the European Union or the United Kingdom, these rights apply under the GDPR. If you reside in California, you may exercise the rights provided under the CCPA/CPRA, including the right to know and the right to request deletion.",
        ],
      },
      {
        h: "10. Instagram and INKY data",
        p: [
          "If you connected your Instagram account to INKY and want your data deleted, email " +
            entity.email +
            ' with the subject "Data Deletion Request", including your Instagram username and the associated email address.',
          "We will remove stored connection data, access tokens, message logs and related account information from our systems within 7 business days, except for what we must retain by law or for security.",
        ],
      },
      {
        h: "10b. INKY",
        lead: [
          "INKY is MarketINK's AI assistant. On behalf of the businesses that connect it, it handles the messages those businesses receive on Instagram and WhatsApp. To do so, it processes this data:",
        ],
        ul: [
          "Instagram and WhatsApp messages received by connected businesses, and the photos in them. INKY does not listen to voice notes.",
          "The profile name and username of the person writing.",
          "If the business connects Google Calendar, its calendar events, to see which times are busy and to create appointments.",
        ],
        p: [
          "INKY uses this data only to reply, qualify and book appointments on the business's behalf. The business can see the conversations, and so can our team, to give support and correct mistakes.",
          "To prepare each reply, the text of the conversation and the photos are sent to Claude, by Anthropic. If Claude doesn't respond, they may be sent to OpenAI. The AI can be wrong: if something doesn't add up, ask to speak with a person at the business.",
          "MarketINK also uses INKY in its own messages: if you write to us on Instagram or WhatsApp, this AI assistant may reply.",
          "If you wrote to a business that uses INKY, you can ask us or that business to delete your messages.",
          "To request deletion of your INKY data, go to [https://inky.marketink.app/data-deletion](https://inky.marketink.app/data-deletion). You can also write to us as described in section 10.",
          "INKY's use and transfer of information received from Google APIs will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.",
        ],
      },
      { h: "11. Minors", p: ["The service is not directed at people under 18 and we do not knowingly collect their data."] },
      { h: "12. Changes", p: ["Any changes will be published on this page with an updated revision date."] },
    ],
  },

  reembolsos: {
    slug: "reembolsos",
    title: "Refund Policy",
    updated: entity.reviewed.en,
    intro: `MarketINK Agency, operated by ${entity.legal}, provides digital and professional services only. It does not sell physical products and does not ship goods.`,
    sections: [
      {
        h: "1. Payments are final",
        p: [
          "All payments made to MarketINK are final and non-refundable. This includes recurring fees, setup fees, implementation work and consulting sessions.",
        ],
      },
      {
        h: "2. Why",
        p: [
          "Once onboarding begins, the strategy call takes place or account access is granted, the service is considered delivered. Allocated time and resources are not recoverable.",
        ],
      },
      {
        h: "3. Subscriptions",
        p: [
          "Subscriptions renew automatically. Cancellation stops future charges but does not produce refunds, credits or prorations of a period already billed.",
          "To cancel, email " + entity.email + " before the next billing date.",
          "INKY starts with 7 free days. If you cancel before day 8, you are not charged.",
        ],
      },
      {
        h: "4. Results",
        p: [
          "MarketINK does not guarantee bookings, leads, revenue, conversion rates or return on investment. The absence of an expected result does not entitle you to a refund.",
        ],
      },
      {
        h: "5. Advertising spend",
        p: [
          "Advertising budget is paid by the client directly to the platform and is separate from MarketINK fees. MarketINK does not refund ad spend.",
        ],
      },
      {
        h: "6. Chargebacks",
        p: [
          "If you have an issue with a charge, contact us first. Filing a chargeback without first attempting to resolve it directly constitutes a breach of the terms of service.",
        ],
      },
      {
        h: "7. Statutory exceptions",
        p: ["Nothing in this policy limits rights granted to you on a mandatory basis by applicable law."],
      },
    ],
  },

  "aviso-legal": {
    slug: "aviso-legal",
    title: "Legal Notice",
    updated: entity.updated.en,
    intro: `Legal information about ${entity.trade}, operated by ${entity.legal}.`,
    sections: [
      {
        h: "Identification",
        p: [`${entity.legal}, a company incorporated in Wyoming, United States.`, entity.address, entity.email],
      },
      {
        h: "Results disclaimer",
        p: [
          "MarketINK provides marketing and commercial booking services. It is not a guaranteed income plan and is not an investment opportunity.",
          "Figures and examples published on this site come from specific clients, are rounded, and are shared with their permission. They are not averages or projections and should not be read as a forecast of what any client will achieve.",
          "The outcome of any marketing strategy depends on city, style, pricing, portfolio, calendar availability, responsiveness, advertising budget and platform policies.",
        ],
      },
      {
        h: "Instagram data deletion request",
        p: [
          "If you connected your Instagram account to INKY and want your data deleted, email " +
            entity.email +
            ' with the subject "Data Deletion Request". Include your Instagram username and the associated email address.',
          "We will remove stored connection data, access tokens, message logs and related account information from our systems within 7 business days, except for what we must retain by law or for security.",
        ],
      },
      {
        h: "Trademarks and content",
        p: [
          "Third-party trademarks, trade names and content appearing on this site belong to their respective owners.",
          "Tattoo images are published with the permission of their artists. Only artists who have authorized it are named.",
          "MarketINK is not affiliated with, sponsored by or endorsed by Meta Platforms, Google, Stripe or any other platform mentioned.",
        ],
      },
      {
        h: "External links",
        p: ["This site may link to third-party pages. MarketINK does not control their content and is not responsible for it."],
      },
    ],
  },

  contacto: {
    slug: "contacto",
    title: "Contact Information",
    updated: entity.updated.en,
    intro: `${entity.trade} is operated by ${entity.legal}.`,
    sections: [
      { h: "Address", p: [entity.address] },
      { h: "Email", p: [entity.email] },
      {
        h: "Hours",
        p: [
          "MarketINK operates on U.S. business days. Response times may vary during public holidays or exceptional circumstances.",
        ],
      },
      {
        h: "Support",
        p: [
          "We handle all inquiries by email, including billing, cancellation and privacy requests. We aim to respond within three business days.",
          "For formal requests we may ask you to verify your identity.",
        ],
      },
      {
        h: "No walk-in office",
        p: ["MarketINK services are delivered digitally. There is no physical office for client visits."],
      },
    ],
  },
};

export const legal: Record<Lang, Record<LegalSlug, Doc>> = { es: ES, en: EN };

/** Etiquetas del pie, por idioma. */
export const legalNav: Record<Lang, { slug: LegalSlug; label: string }[]> = {
  es: [
    { slug: "terminos", label: "Términos" },
    { slug: "privacidad", label: "Privacidad" },
    { slug: "reembolsos", label: "Reembolsos" },
    { slug: "aviso-legal", label: "Aviso legal" },
    { slug: "contacto", label: "Contacto" },
  ],
  en: [
    { slug: "terminos", label: "Terms" },
    { slug: "privacidad", label: "Privacy" },
    { slug: "reembolsos", label: "Refunds" },
    { slug: "aviso-legal", label: "Legal notice" },
    { slug: "contacto", label: "Contact" },
  ],
};

/** Lo que se lee junto a un botón de pago del plan mensual (auditorías) y después de pagar (/welcome). */
export const payNote: Record<Lang, { before: string; after: string }> = {
  es: {
    before:
      "Plan mensual: se renueva solo hasta que canceles. Stripe te muestra el precio antes de pagar. Al empezar aceptas los [Términos](/es/legal/terminos), la [Política de privacidad](/es/legal/privacidad) y la [Política de reembolsos](/es/legal/reembolsos).",
    after:
      "Tu plan se renueva cada mes hasta que canceles. Las condiciones están en los [Términos](/es/legal/terminos), la [Política de privacidad](/es/legal/privacidad) y la [Política de reembolsos](/es/legal/reembolsos).",
  },
  en: {
    before:
      "Monthly plan: it renews automatically until you cancel. Stripe shows you the price before you pay. By starting you agree to the [Terms](/en/legal/terminos), the [Privacy Policy](/en/legal/privacidad) and the [Refund Policy](/en/legal/reembolsos).",
    after:
      "Your plan renews every month until you cancel. The conditions are in the [Terms](/en/legal/terminos), the [Privacy Policy](/en/legal/privacidad) and the [Refund Policy](/en/legal/reembolsos).",
  },
};
