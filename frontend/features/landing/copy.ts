export type Language = "en" | "es";

const en = {
  header: {
    brand: "Aesterial",
    brandSub: "Impact Protocol",
    navLabel: "Primary",
    nav: {
      problem: "Problem",
      solution: "Protocol",
      howItWorks: "How it works",
      audience: "Who it's for",
    },
    cta: "Open dashboard",
    ctaShort: "Dashboard",
    languageLabel: "Language",
  },
  hero: {
    eyebrow: "Stellar Testnet · Early-stage demo",
    title: "Verifiable funding agreements, from commitment to milestone.",
    subtitle:
      "Aesterial models grant-style funding as on-chain agreements on Stellar Soroban — defined roles, milestones with amounts, and a lifecycle the people involved can inspect together.",
    primaryCta: "Open the dashboard",
    secondaryCta: "See how it works",
    note: "Runs on Stellar Testnet as an early-stage demo. Not a production release.",
  },
  problem: {
    eyebrow: "The problem",
    title: "Funding is a coordination problem, not only a payment problem.",
    intro:
      "When several parties commit to funding work in stages, the agreement ends up living in many places at once. Without a shared record, follow-through gets fragile.",
    items: [
      {
        title: "Commitments scatter",
        body: "Terms, roles, and amounts are spread across documents, messages, and spreadsheets, with no single version everyone works from.",
      },
      {
        title: "Milestones drift",
        body: "What was agreed as a milestone changes in practice, and there is no shared record of when progress was reported.",
      },
      {
        title: "Evidence arrives out of band",
        body: "Supporting documents travel through email or chat, detached from the milestone they are meant to justify.",
      },
      {
        title: "Accountability is reconstructed later",
        body: "Reports get assembled at the end from memory and fragments, instead of being traceable while the work happens.",
      },
    ],
  },
  solution: {
    eyebrow: "The protocol",
    title: "Open infrastructure for verifiable funding agreements.",
    body: [
      "Aesterial is not a donation checkout. It is a shared record for grant-style funding: who committed to what, which milestones define progress, and how each one moved through its lifecycle.",
      "Each agreement is a contract instance on Stellar Soroban with defined roles — funder, grantee, and arbiter — and milestones with amounts and metadata URIs. The contract manages state, permissions, and events; an index makes agreements discoverable in the dashboard.",
    ],
    panelEyebrow: "In the dashboard today",
    panelTitle: "What the Testnet demo implements",
    capabilities: [
      "Deploy and index new funding agreements from the dashboard",
      "View agreement status and milestone progress on-chain",
      "Submit, approve, reject, and complete milestones under contract-enforced roles",
      "Review disbursements per milestone",
      "See organizations rolled up from the agreement index",
      "Follow activity and export it as CSV or JSON",
      "Connect a Freighter wallet to sign Stellar Testnet transactions",
    ],
  },
  howItWorks: {
    eyebrow: "How it works",
    title: "How a funding agreement moves.",
    intro:
      "Five steps describe the idea behind Aesterial. This walkthrough is a conceptual model; the note under the steps explains what the current Testnet contract implements.",
    stepLabel: "Step",
    steps: [
      {
        label: "Agreement",
        title: "Agreement",
        body: "A funder, a grantee, and an arbiter agree on a purpose, roles, and the milestones that define success. In Aesterial, the agreement is recorded on Stellar Soroban.",
      },
      {
        label: "Milestones",
        title: "Milestones",
        body: "The commitment is broken into discrete milestones, each with an amount and a metadata URI, so progress can be reviewed piece by piece.",
      },
      {
        label: "Evidence",
        title: "Evidence",
        body: "A milestone's metadata URI can point to the documentation that supports a progress claim. Aesterial does not verify evidence automatically; review stays with the participants.",
      },
      {
        label: "Approval",
        title: "Approval",
        body: "When work is submitted for a milestone, an authorized participant approves or rejects it. In the current contract, the arbiter approves or rejects; each transition is recorded on-chain as part of the agreement's state and events.",
      },
      {
        label: "Disbursement",
        title: "Disbursement",
        body: "Funds move to the grantee as native XLM. In the current Testnet demo this is a separate step — the contract does not transfer funds on its own.",
      },
    ],
    noteTitle: "What exists in the current Testnet demo",
    note: "The contract implements the agreement lifecycle Draft → Active → Paused → Completed / Cancelled / Archived and the milestone flow Pending → Submitted → Approved or Rejected → Completed. The funder manages the lifecycle, the grantee submits milestones, and the arbiter approves, rejects, or completes them. Evidence is referenced by metadata URI and reviewed manually — there is no automated verification — and XLM payments to the grantee are not executed by the contract.",
  },
  audience: {
    eyebrow: "Who it's for",
    title: "For the people who commit and account for funding.",
    intro:
      "Aesterial is aimed at organizations that commit funds in stages and need each stage to be legible to everyone involved.",
    items: [
      {
        title: "Foundations and NGOs",
        body: "Structure multi-stage grants as agreements with defined roles, milestones, and a visible history of each transition.",
      },
      {
        title: "Social organizations",
        body: "Coordinate commitments with funders from a shared record instead of scattered updates.",
      },
      {
        title: "Impact funding programs",
        body: "Review milestone submissions and approvals in one dashboard, with activity that can be exported.",
      },
      {
        title: "Cultural and community initiatives",
        body: "Make the terms and stages of a project legible to everyone involved, from the first commitment onward.",
      },
    ],
  },
  cta: {
    eyebrow: "Stellar Testnet · Early-stage demo",
    title: "See the protocol as it runs today.",
    body: "Open the dashboard to explore funding agreements, milestones, and activity on Stellar Testnet — the current state of the protocol, openly visible.",
    button: "Open the dashboard",
  },
  footer: {
    brand: "Aesterial",
    tagline:
      "Open infrastructure for verifiable funding agreements on Stellar Soroban.",
    navLabel: "Footer",
    dashboard: "Dashboard",
    github: "GitHub repository",
    disclaimer: "Early-stage Stellar Testnet demo. Not a production release.",
    note: "Aesterial Impact Protocol",
  },
};

const es: typeof en = {
  header: {
    brand: "Aesterial",
    brandSub: "Impact Protocol",
    navLabel: "Navegación principal",
    nav: {
      problem: "Problema",
      solution: "Protocolo",
      howItWorks: "Cómo funciona",
      audience: "Para quién",
    },
    cta: "Abrir panel",
    ctaShort: "Panel",
    languageLabel: "Idioma",
  },
  hero: {
    eyebrow: "Testnet de Stellar · Demo en etapa temprana",
    title: "Acuerdos de financiamiento verificables, del compromiso al hito.",
    subtitle:
      "Aesterial modela el financiamiento tipo subvención como acuerdos on-chain en Stellar Soroban: roles definidos, hitos con montos y un ciclo de vida que las partes pueden revisar en conjunto.",
    primaryCta: "Abrir el panel",
    secondaryCta: "Ver cómo funciona",
    note: "Funciona en la Testnet de Stellar como demo en etapa temprana. No es una versión de producción.",
  },
  problem: {
    eyebrow: "El problema",
    title: "El financiamiento es un problema de coordinación, no solo de pago.",
    intro:
      "Cuando varias partes se comprometen a financiar trabajo por etapas, el acuerdo termina viviendo en muchos lugares a la vez. Sin un registro compartido, el seguimiento se vuelve frágil.",
    items: [
      {
        title: "Los compromisos se dispersan",
        body: "Términos, roles y montos quedan repartidos entre documentos, mensajes y planillas, sin una versión única en la que todos trabajen.",
      },
      {
        title: "Los hitos se desdibujan",
        body: "Lo acordado como hito cambia en la práctica y no hay un registro compartido de cuándo se reportó el avance.",
      },
      {
        title: "La evidencia llega por fuera",
        body: "Los documentos de respaldo circulan por correo o chat, separados del hito que deberían justificar.",
      },
      {
        title: "La rendición de cuentas se reconstruye tarde",
        body: "Los informes se arman al final con memoria y fragmentos, en lugar de poder rastrearse mientras el trabajo avanza.",
      },
    ],
  },
  solution: {
    eyebrow: "El protocolo",
    title: "Infraestructura abierta para acuerdos de financiamiento verificables.",
    body: [
      "Aesterial no es una pasarela de donaciones. Es un registro compartido para financiamiento tipo subvención: quién se comprometió a qué, qué hitos definen el avance y cómo atravesó cada uno su ciclo de vida.",
      "Cada acuerdo es una instancia de contrato en Stellar Soroban con roles definidos — financiador, beneficiario y árbitro — e hitos con montos y URIs de metadatos. El contrato administra estado, permisos y eventos; un índice hace que los acuerdos se puedan descubrir desde el panel.",
    ],
    panelEyebrow: "En el panel hoy",
    panelTitle: "Lo que implementa la demo en Testnet",
    capabilities: [
      "Desplegar e indexar nuevos acuerdos de financiamiento desde el panel",
      "Ver el estado del acuerdo y el avance de los hitos on-chain",
      "Enviar, aprobar, rechazar y completar hitos con roles exigidos por el contrato",
      "Revisar los desembolsos por hito",
      "Ver organizaciones agregadas a partir del índice de acuerdos",
      "Seguir la actividad y exportarla en CSV o JSON",
      "Conectar una billetera Freighter para firmar transacciones en la Testnet de Stellar",
    ],
  },
  howItWorks: {
    eyebrow: "Cómo funciona",
    title: "Cómo avanza un acuerdo de financiamiento.",
    intro:
      "Cinco pasos describen la idea detrás de Aesterial. Este recorrido es un modelo conceptual; la nota debajo de los pasos explica qué implementa el contrato actual en Testnet.",
    stepLabel: "Paso",
    steps: [
      {
        label: "Acuerdo",
        title: "Acuerdo",
        body: "Un financiador, un beneficiario y un árbitro acuerdan un propósito, roles y los hitos que definen el éxito. En Aesterial, el acuerdo queda registrado en Stellar Soroban.",
      },
      {
        label: "Hitos",
        title: "Hitos",
        body: "El compromiso se divide en hitos concretos, cada uno con un monto y una URI de metadatos, para que el avance se pueda revisar parte por parte.",
      },
      {
        label: "Evidencia",
        title: "Evidencia",
        body: "La URI de metadatos de un hito puede apuntar a la documentación que respalda un avance. Aesterial no verifica la evidencia automáticamente: la revisión queda en manos de los participantes.",
      },
      {
        label: "Aprobación",
        title: "Aprobación",
        body: "Cuando se envía el trabajo de un hito, un participante autorizado lo aprueba o lo rechaza. En el contrato actual, el árbitro aprueba o rechaza; cada transición queda registrada on-chain como parte del estado y los eventos del acuerdo.",
      },
      {
        label: "Desembolso",
        title: "Desembolso",
        body: "Los fondos llegan al beneficiario en XLM nativos. En la demo actual en Testnet es un paso separado: el contrato no transfiere fondos por sí solo.",
      },
    ],
    noteTitle: "Qué existe en la demo actual en Testnet",
    note: "El contrato implementa el ciclo de vida del acuerdo Draft → Active → Paused → Completed / Cancelled / Archived y el flujo de hitos Pending → Submitted → Approved o Rejected → Completed. El financiador gestiona el ciclo de vida, el beneficiario envía hitos y el árbitro los aprueba, rechaza o completa. La evidencia se referencia mediante URI de metadatos y se revisa manualmente — no hay verificación automática — y los pagos en XLM al beneficiario no los ejecuta el contrato.",
  },
  audience: {
    eyebrow: "Para quién es",
    title: "Para quienes comprometen fondos y rinden cuentas por ellos.",
    intro:
      "Aesterial está dirigido a organizaciones que comprometen fondos por etapas y necesitan que cada etapa sea legible para todas las partes.",
    items: [
      {
        title: "Fundaciones y ONG",
        body: "Estructurar subvenciones en etapas como acuerdos con roles definidos, hitos y un historial visible de cada transición.",
      },
      {
        title: "Organizaciones sociales",
        body: "Coordinar compromisos con financiadores desde un registro compartido en lugar de actualizaciones dispersas.",
      },
      {
        title: "Programas de financiamiento de impacto",
        body: "Revisar envíos y aprobaciones de hitos desde un solo panel, con actividad que se puede exportar.",
      },
      {
        title: "Iniciativas culturales y comunitarias",
        body: "Hacer legibles los términos y las etapas de un proyecto para todas las partes, desde el primer compromiso.",
      },
    ],
  },
  cta: {
    eyebrow: "Testnet de Stellar · Demo en etapa temprana",
    title: "Mira el protocolo tal como funciona hoy.",
    body: "Abre el panel para explorar acuerdos de financiamiento, hitos y actividad en la Testnet de Stellar: el estado actual del protocolo, visible para todos.",
    button: "Abrir el panel",
  },
  footer: {
    brand: "Aesterial",
    tagline:
      "Infraestructura abierta para acuerdos de financiamiento verificables en Stellar Soroban.",
    navLabel: "Pie de página",
    dashboard: "Panel",
    github: "Repositorio en GitHub",
    disclaimer:
      "Demo en etapa temprana en la Testnet de Stellar. No es una versión de producción.",
    note: "Aesterial Impact Protocol",
  },
};

export const copy: Record<Language, typeof en> = { en, es };

export type LandingCopy = typeof en;
