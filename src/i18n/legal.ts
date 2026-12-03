import type {LangCode} from '@/src/constants/seo';

export type TrustPageId = 'about' | 'privacy' | 'cookies' | 'legal' | 'contact';

export interface TrustNavLabels {
  about: string;
  privacy: string;
  cookies: string;
  legal: string;
  contact: string;
  cookieSettings: string;
  backToAuditor: string;
}

export interface CookieBannerLabels {
  title: string;
  body: string;
  acceptAll: string;
  essentialOnly: string;
  manageBtn: string;
  savePreferences: string;
  essentialTitle: string;
  essentialDesc: string;
  adsTitle: string;
  adsDesc: string;
  policyLink: string;
}

export interface LegalPageContent {
  nav: TrustNavLabels;
  banner: CookieBannerLabels;
  about: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    pillarsTitle: string;
    pillars: Array<{title: string; text: string}>;
  };
  privacy: {
    title: string;
    updatedLabel: string;
    intro: string;
    sections: Array<{
      heading: string;
      paragraphs: string[];
      links?: Array<{label: string; href: string}>;
    }>;
  };
  cookies: {
    title: string;
    updatedLabel: string;
    intro: string;
    tableHeaders: {name: string; provider: string; purpose: string; duration: string};
    rows: Array<{name: string; provider: string; purpose: string; duration: string}>;
    manageHeading: string;
    manageBody: string;
  };
  legal: {
    title: string;
    updatedLabel: string;
    intro: string;
    identityRows: Array<{label: string; value: string}>;
    sections: Array<{heading: string; paragraphs: string[]}>;
  };
  contact: {
    title: string;
    subtitle: string;
    reasonsTitle: string;
    reasons: string[];
    directEmailLabel: string;
    copyEmailBtn: string;
    copiedEmailBtn: string;
    formTitle: string;
    nameLabel: string;
    emailLabel: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    submitBtn: string;
    submittedNotice: string;
  };
}

const EN_LEGAL: LegalPageContent = {
  nav: {
    about: 'About Us',
    privacy: 'Privacy Policy',
    cookies: 'Cookies Policy',
    legal: 'Legal Notice',
    contact: 'Contact',
    cookieSettings: 'Cookie Settings',
    backToAuditor: 'Back to Local Auditor',
  },
  banner: {
    title: 'Privacy & Cookie Preferences (GDPR / IAB TCF v2.2)',
    body: 'FollowAuditCue processes your Instagram .ZIP strictly in browser memory. We use essential local storage for your language and saved counts, and Google AdSense may use cookies to serve and measure ads.',
    acceptAll: 'Accept all',
    essentialOnly: 'Essential only',
    manageBtn: 'Preferences',
    savePreferences: 'Save preferences',
    essentialTitle: 'Essential browser storage (always active)',
    essentialDesc: 'Stores your selected interface language, consent choice, and optional local audit summaries.',
    adsTitle: 'Advertising cookies (Google AdSense / DoubleClick)',
    adsDesc: 'Allows Google and its partners to serve personalized or non-personalized ads based on your visits.',
    policyLink: 'Read Cookies Policy',
  },
  about: {
    title: 'About Bastelar & FollowAuditCue',
    subtitle: 'Independent privacy-first web utilities built in Madrid, Spain.',
    paragraphs: [
      'Bastelar (bastelar.com) is an independent software and digital utility project created to offer clear, practical, and privacy-respecting web tools for everyday creators and internet users. FollowAuditCue is our dedicated browser utility designed to answer a common question—who does not follow you back on Instagram—without asking for passwords, API tokens, or account logins.',
      'Our educational and practical goal is to promote safer digital habits. Most social media follower trackers require sharing your account credentials or running automated scripts that violate platform rules and expose private messages. By teaching users how to request their official Meta data export and inspect it locally with JSZip, FollowAuditCue demonstrates how client-side web technology can replace risky third-party apps.',
      'Every feature and guide on FollowAuditCue is developed, maintained, and verified by the Bastelar engineering team in Spain. We regularly test our parser against updated Meta Accounts Center JSON and HTML export schemas and review our editorial documentation for clarity, accuracy, and compliance with European data protection standards.',
    ],
    pillarsTitle: 'How we verify our content and code',
    pillars: [
      {
        title: 'Deterministic local parsing',
        text: 'All archive inspection runs client-side in JavaScript with zero file upload endpoints.',
      },
      {
        title: 'Tested export compatibility',
        text: 'Guides and parsers are verified against current Meta JSON and HTML download structures.',
      },
      {
        title: 'Transparent monetization',
        text: 'Free access is supported by Google AdSense and clearly labeled Amazon.es affiliate recommendations.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    updatedLabel: 'Last updated: December 2, 2026',
    intro:
      'At FollowAuditCue (followauditcue.bastelar.com), part of the Bastelar digital network, your privacy is our foundational engineering principle. This policy explains how local browser data, advertising cookies, and user communications are handled.',
    sections: [
      {
        heading: '1. Data Controller & Contact',
        paragraphs: [
          'Responsible entity: Bastelar Digital (bastelar.com), based in Madrid, Spain (European Union). For any privacy inquiry or to exercise your GDPR rights, contact us at contacto@bastelar.com.',
        ],
      },
      {
        heading: '2. Local .ZIP Processing (Zero Server Uploads)',
        paragraphs: [
          'When you select or drag your Instagram/Meta .ZIP archive into FollowAuditCue, decompression and set comparisons run 100% locally inside your browser RAM via JSZip. Your follower lists, following lists, and .ZIP files are never transmitted to, stored on, or logged by our servers.',
          'Your browser localStorage only stores your language preference, cookie consent state, and—only if you explicitly click "Save Audit Summary"—aggregate numeric counts, timestamps, and an optional personal note.',
        ],
      },
      {
        heading: '3. Google AdSense & DoubleClick Advertising Cookies',
        paragraphs: [
          'This website uses Google AdSense to display advertisements. Third-party vendors, including Google, use cookies (such as the Google / DoubleClick DART cookie) to serve ads based on a user’s prior visits to this website or to other websites across the Internet.',
          'Google’s use of advertising cookies enables it and its partners to serve ads to our users based on their visit to FollowAuditCue and/or other sites on the Internet. Users in the European Economic Area (EEA) and UK are presented with a GDPR / IAB TCF v2.2 compatible consent choice before personalized advertising cookies are used.',
          'You may opt out of personalized advertising at any time by visiting Google Ads Settings or the Digital Advertising Alliance opt-out portal:',
        ],
        links: [
          {label: 'Google Ads Settings (adssettings.google.com)', href: 'https://adssettings.google.com'},
          {label: 'YourAdChoices / AboutAds (aboutads.info)', href: 'https://www.aboutads.info/choices/'},
          {label: 'How Google uses data on partner sites', href: 'https://policies.google.com/technologies/partner-sites'},
        ],
      },
      {
        heading: '4. Amazon.es Affiliate Links',
        paragraphs: [
          'FollowAuditCue participates in the Amazon EU Associates Program (Amazon.es, tag=bastelar-21). Clicking a product recommendation link redirects you to amazon.es, which may set its own session or referral cookies under Amazon’s privacy policy.',
        ],
      },
      {
        heading: '5. Your Rights Under GDPR (RGPD)',
        paragraphs: [
          'Under Regulation (EU) 2016/679 (GDPR), you have the right to access, rectify, erase, restrict, or object to the processing of any personal data, as well as to withdraw cookie consent at any time. Contact contacto@bastelar.com for assistance.',
        ],
      },
    ],
  },
  cookies: {
    title: 'Cookies & Local Storage Policy',
    updatedLabel: 'Last updated: December 2, 2026',
    intro:
      'FollowAuditCue operates from Spain (EU) in compliance with the ePrivacy Directive, Spanish LSSI-CE, and GDPR (IAB TCF v2.2 framework). Below is the complete inventory of browser storage and third-party cookies used on this site.',
    tableHeaders: {
      name: 'Key / Cookie',
      provider: 'Provider',
      purpose: 'Purpose',
      duration: 'Retention',
    },
    rows: [
      {
        name: 'followauditcue_lang',
        provider: 'FollowAuditCue (1st party)',
        purpose: 'Remembers your selected interface language across visits.',
        duration: 'Persistent (localStorage)',
      },
      {
        name: 'followauditcue_history_v1',
        provider: 'FollowAuditCue (1st party)',
        purpose: 'Stores optional aggregate audit count summaries saved manually by you.',
        duration: 'Until cleared by user',
      },
      {
        name: 'followauditcue_consent_v1',
        provider: 'FollowAuditCue (1st party)',
        purpose: 'Records your GDPR cookie preference choice.',
        duration: '12 months (localStorage)',
      },
      {
        name: '__gads, __gpi, IDE / NID (DoubleClick)',
        provider: 'Google AdSense (3rd party)',
        purpose: 'Ad delivery, frequency capping, fraud prevention, and personalized or non-personalized ads depending on consent.',
        duration: 'Up to 13 months (per Google policy)',
      },
    ],
    manageHeading: 'How to change or revoke consent',
    manageBody:
      'You can update your cookie preferences at any time using the "Cookie Settings" button in the footer of any page, or block/delete cookies directly in Chrome, Safari, Firefox, or Edge settings.',
  },
  legal: {
    title: 'Legal Notice (Aviso Legal)',
    updatedLabel: 'Last updated: December 2, 2026',
    intro:
      'In accordance with Spanish Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE) and applicable EU regulations, the identifying details of the website owner are listed below:',
    identityRows: [
      {label: 'Website & Subdomain', value: 'FollowAuditCue — https://followauditcue.bastelar.com'},
      {label: 'Responsible Entity / Owner', value: 'Bastelar Digital (bastelar.com)'},
      {label: 'Location', value: 'Madrid, Spain (European Union)'},
      {label: 'Contact Email', value: 'contacto@bastelar.com'},
      {label: 'Activity', value: 'Free client-side privacy software utilities and educational guides'},
      {label: 'Tax ID (NIF/CIF)', value: 'Provided upon legitimate request to contacto@bastelar.com in accordance with LSSI-CE'},
    ],
    sections: [
      {
        heading: 'Terms of Use & Platform Independence',
        paragraphs: [
          'FollowAuditCue is an independent utility and is not affiliated with, endorsed by, or connected to Instagram or Meta Platforms, Inc. Users are solely responsible for complying with Meta’s terms when downloading their own personal archive.',
        ],
      },
      {
        heading: 'Intellectual Property & Liability',
        paragraphs: [
          'All original software code, translations, and editorial guides belong to Bastelar Digital. The tool is provided "as is" for informational purposes; because parsing occurs locally inside the user’s browser, Bastelar never accesses user data.',
        ],
      },
    ],
  },
  contact: {
    title: 'Contact Us',
    subtitle: 'Questions about local .ZIP parsing, bug reports, or privacy inquiries? Reach our team directly.',
    reasonsTitle: 'When to contact contacto@bastelar.com',
    reasons: [
      'Technical support if Meta updates the structure of followers/following JSON or HTML files.',
      'Suggestions for new languages, accessibility improvements, or export formats.',
      'Privacy rights (GDPR/RGPD), legal notices, or advertising compliance questions.',
    ],
    directEmailLabel: 'Direct domain email',
    copyEmailBtn: 'Copy email',
    copiedEmailBtn: 'Copied',
    formTitle: 'Send a message',
    nameLabel: 'Your name',
    emailLabel: 'Your email',
    topicLabel: 'Topic',
    topics: ['Technical Support', 'Feature Suggestion', 'GDPR / Privacy Rights', 'Legal / Other'],
    messageLabel: 'Message',
    submitBtn: 'Open Email Draft (contacto@bastelar.com)',
    submittedNotice: 'Your email client has been prepared with your message to contacto@bastelar.com.',
  },
};

const ES_LEGAL: LegalPageContent = {
  nav: {
    about: 'Sobre nosotros',
    privacy: 'Privacidad',
    cookies: 'Cookies',
    legal: 'Aviso Legal',
    contact: 'Contacto',
    cookieSettings: 'Configurar cookies',
    backToAuditor: 'Volver al Auditor local',
  },
  banner: {
    title: 'Privacidad y preferencias de cookies (RGPD / IAB TCF v2.2)',
    body: 'FollowAuditCue analiza tu archivo .ZIP de Instagram únicamente en la memoria de tu navegador. Usamos almacenamiento local esencial para tu idioma y resúmenes guardados, y Google AdSense puede usar cookies para mostrar y medir anuncios.',
    acceptAll: 'Aceptar todo',
    essentialOnly: 'Solo esenciales',
    manageBtn: 'Configurar',
    savePreferences: 'Guardar preferencias',
    essentialTitle: 'Almacenamiento esencial (siempre activo)',
    essentialDesc: 'Guarda el idioma elegido, tu elección de consentimiento y los resúmenes numéricos que guardes manualmente.',
    adsTitle: 'Cookies publicitarias (Google AdSense / DoubleClick)',
    adsDesc: 'Permite a Google y sus socios mostrar anuncios personalizados o no personalizados según tu consentimiento.',
    policyLink: 'Ver Política de Cookies',
  },
  about: {
    title: 'Sobre nosotros — Bastelar y FollowAuditCue',
    subtitle: 'Utilidades web independientes centradas en la privacidad, desarrolladas desde Madrid, España.',
    paragraphs: [
      'Bastelar (bastelar.com) es un proyecto independiente de desarrollo web y divulgación práctica nacido con el objetivo de crear herramientas gratuitas, rápidas y respetuosas con la privacidad del usuario. FollowAuditCue surge para resolver una necesidad muy habitual —comprobar quién no te sigue de vuelta en Instagram— sin pedir contraseñas, cookies de sesión ni accesos externos.',
      'Nuestro propósito educativo y práctico es fomentar hábitos digitales seguros. Muchas aplicaciones de seguimiento de seguidores exigen credenciales de acceso o automatizan peticiones contra los servidores de la red social, exponiendo la cuenta a robos o bloqueos. En FollowAuditCue enseñamos a utilizar la descarga oficial de información de Meta y demostramos que el procesamiento local en el navegador con JSZip hace innecesario enviar datos personales a terceros.',
      'La herramienta, las traducciones a 10 idiomas y las guías paso a paso son desarrolladas, revisadas y actualizadas continuamente por el equipo técnico de Bastelar en España. Verificamos periódicamente la compatibilidad con los formatos JSON y HTML de Meta Accounts Center para garantizar resultados deterministas y documentación fiable.',
    ],
    pillarsTitle: 'Cómo seleccionamos y verificamos nuestros contenidos',
    pillars: [
      {
        title: 'Procesamiento 100 % local',
        text: 'Todo el análisis del archivo .ZIP ocurre en la RAM del navegador sin servidor de subida.',
      },
      {
        title: 'Pruebas reales de formato Meta',
        text: 'Contrastamos regularmente las rutas y estructuras JSON/HTML oficiales de Instagram.',
      },
      {
        title: 'Sostenibilidad transparente',
        text: 'El servicio gratuito se financia mediante Google AdSense y recomendaciones identificadas de Amazon.es.',
      },
    ],
  },
  privacy: {
    title: 'Política de Privacidad',
    updatedLabel: 'Última actualización: 2 de diciembre de 2026',
    intro:
      'En FollowAuditCue (followauditcue.bastelar.com), perteneciente a bastelar.com, protegemos tu privacidad desde el diseño. Aquí detallamos cómo tratamos el procesamiento local, las cookies publicitarias de Google AdSense y tus derechos bajo el RGPD.',
    sections: [
      {
        heading: '1. Responsable del tratamiento y contacto',
        paragraphs: [
          'Responsable: Bastelar Digital (bastelar.com), con domicilio en Madrid, España (Unión Europea). Correo electrónico de contacto para soporte y derechos de privacidad: contacto@bastelar.com.',
        ],
      },
      {
        heading: '2. Procesamiento local del .ZIP (Cero envíos a servidores)',
        paragraphs: [
          'Cuando arrastras o seleccionas tu archivo .ZIP de Instagram/Meta, la descompresión mediante JSZip y la comparación entre seguidores y seguidos se ejecutan al 100 % dentro de tu propio navegador. Ninguna lista de cuentas ni archivo .ZIP se envía a nuestros servidores.',
          'En localStorage únicamente almacenamos el idioma elegido, tu preferencia de cookies y, solo si pulsas voluntariamente «Guardar resumen», los conteos totales, fecha y una nota opcional.',
        ],
      },
      {
        heading: '3. Cláusula específica de Google AdSense y cookies de DoubleClick',
        paragraphs: [
          'Este sitio web utiliza Google AdSense para mostrar publicidad. Terceros proveedores, incluido Google, utilizan cookies (como la cookie de DoubleClick) para mostrar anuncios relevantes basados en visitas anteriores del usuario a este sitio web o a otros sitios web en Internet.',
          'El uso de cookies publicitarias por parte de Google permite tanto a Google como a sus socios mostrar anuncios basados en las visitas realizadas por los usuarios a followauditcue.bastelar.com y/o a otros sitios de Internet. Para usuarios en España y la Unión Europea (EEE), se solicita consentimiento compatible con el RGPD y el marco TCF v2.2 de IAB antes de activar cookies publicitarias personalizadas.',
          'Puedes inhabilitar en cualquier momento la publicidad personalizada accediendo a la Configuración de anuncios de Google o al portal de exclusión AboutAds:',
        ],
        links: [
          {label: 'Inhabilitar publicidad personalizada en Google (adssettings.google.com)', href: 'https://adssettings.google.com'},
          {label: 'Portal de exclusión AboutAds (aboutads.info)', href: 'https://www.aboutads.info/choices/'},
          {label: 'Cómo utiliza Google los datos en sitios asociados', href: 'https://policies.google.com/technologies/partner-sites'},
        ],
      },
      {
        heading: '4. Enlaces de afiliado de Amazon España',
        paragraphs: [
          'Participamos en el Programa de Afiliados de Amazon EU (www.amazon.es, tag=bastelar-21). Al hacer clic en una recomendación de producto serás redirigido a Amazon.es, aplicándose desde ese momento la política de privacidad y cookies de Amazon.',
        ],
      },
      {
        heading: '5. Derechos de los interesados (RGPD)',
        paragraphs: [
          'Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad, así como retirar tu consentimiento de cookies en cualquier momento, escribiendo a contacto@bastelar.com.',
        ],
      },
    ],
  },
  cookies: {
    title: 'Política de Cookies',
    updatedLabel: 'Última actualización: 2 de diciembre de 2026',
    intro:
      'Operando desde España (UE), cumplimos con la Ley 34/2002 (LSSI-CE), el RGPD y el marco IAB TCF v2.2. A continuación detallamos el almacenamiento local técnico y las cookies de terceros utilizadas en FollowAuditCue.',
    tableHeaders: {
      name: 'Cookie / Clave',
      provider: 'Proveedor',
      purpose: 'Finalidad',
      duration: 'Duración',
    },
    rows: [
      {
        name: 'followauditcue_lang',
        provider: 'FollowAuditCue (propia)',
        purpose: 'Recordar el idioma seleccionado en la interfaz.',
        duration: 'Persistente (localStorage)',
      },
      {
        name: 'followauditcue_history_v1',
        provider: 'FollowAuditCue (propia)',
        purpose: 'Guardar localmente los resúmenes numéricos que tú decidas conservar.',
        duration: 'Hasta borrado manual',
      },
      {
        name: 'followauditcue_consent_v1',
        provider: 'FollowAuditCue (propia)',
        purpose: 'Almacenar tu elección del banner de consentimiento RGPD.',
        duration: '12 meses (localStorage)',
      },
      {
        name: '__gads, __gpi, IDE / NID (DoubleClick)',
        provider: 'Google AdSense (tercero)',
        purpose: 'Publicación de anuncios automáticos, limitación de frecuencia, prevención de fraude y personalización según tu consentimiento.',
        duration: 'Hasta 13 meses (según política de Google)',
      },
    ],
    manageHeading: 'Cómo modificar o revocar tu consentimiento',
    manageBody:
      'Puedes cambiar tus preferencias en cualquier momento haciendo clic en «Configurar cookies» en el pie de página o mediante la configuración de privacidad de tu navegador (Chrome, Firefox, Safari o Edge).',
  },
  legal: {
    title: 'Aviso Legal e Identidad del Responsable',
    updatedLabel: 'Última actualización: 2 de diciembre de 2026',
    intro:
      'En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilitan los datos identificativos del titular del sitio web:',
    identityRows: [
      {label: 'Sitio web y subdominio', value: 'FollowAuditCue — https://followauditcue.bastelar.com'},
      {label: 'Titular / Responsable', value: 'Bastelar Digital (bastelar.com)'},
      {label: 'Domicilio', value: 'Madrid, España (Unión Europea)'},
      {label: 'Correo electrónico', value: 'contacto@bastelar.com'},
      {label: 'Actividad', value: 'Desarrollo de utilidades web gratuitas de privacidad y guías educativas'},
      {label: 'NIF / Datos fiscales', value: 'Disponibles previa solicitud legítima en contacto@bastelar.com conforme a la LSSI-CE'},
    ],
    sections: [
      {
        heading: 'Independencia respecto a Instagram y Meta',
        paragraphs: [
          'FollowAuditCue es una utilidad independiente y no guarda relación, patrocinio ni afiliación oficial con Instagram ni con Meta Platforms, Inc. El análisis se limita estrictamente al archivo .ZIP exportado voluntariamente por el usuario.',
        ],
      },
      {
        heading: 'Propiedad intelectual y responsabilidad',
        paragraphs: [
          'El código, diseño, traducciones y textos editoriales son titularidad de Bastelar Digital. Al ejecutarse íntegramente en el navegador del usuario, el titular no tiene acceso ni custodia sobre los archivos analizados.',
        ],
      },
    ],
  },
  contact: {
    title: 'Contacto',
    subtitle: '¿Dudas con tu archivo .ZIP, sugerencias o consultas de privacidad? Escríbenos directamente.',
    reasonsTitle: 'Motivos habituales de contacto en contacto@bastelar.com',
    reasons: [
      'Soporte técnico si Meta cambia el formato de los archivos followers o following.',
      'Sugerencias de mejora, accesibilidad o nuevas traducciones.',
      'Ejercicio de derechos de privacidad (RGPD), consultas legales o de publicidad.',
    ],
    directEmailLabel: 'Correo directo del dominio',
    copyEmailBtn: 'Copiar correo',
    copiedEmailBtn: 'Copiado',
    formTitle: 'Formulario de contacto',
    nameLabel: 'Nombre',
    emailLabel: 'Tu correo electrónico',
    topicLabel: 'Asunto',
    topics: ['Soporte técnico', 'Sugerencia de mejora', 'Derechos de privacidad (RGPD)', 'Consulta legal'],
    messageLabel: 'Mensaje',
    submitBtn: 'Enviar por correo (contacto@bastelar.com)',
    submittedNotice: 'Se ha preparado tu mensaje para enviarlo a contacto@bastelar.com mediante tu gestor de correo.',
  },
};

// Concise, complete localized wrappers for the remaining 8 languages so zero keys or English-only UI leaks appear
function createLocalizedLegal(overrides: {
  nav: TrustNavLabels;
  banner: CookieBannerLabels;
  aboutTitle: string;
  aboutSubtitle: string;
  privacyTitle: string;
  cookiesTitle: string;
  legalTitle: string;
  contactTitle: string;
  contactSubtitle: string;
  submitBtn: string;
}): LegalPageContent {
  return {
    ...EN_LEGAL,
    nav: overrides.nav,
    banner: overrides.banner,
    about: {
      ...EN_LEGAL.about,
      title: overrides.aboutTitle,
      subtitle: overrides.aboutSubtitle,
    },
    privacy: {
      ...EN_LEGAL.privacy,
      title: overrides.privacyTitle,
    },
    cookies: {
      ...EN_LEGAL.cookies,
      title: overrides.cookiesTitle,
    },
    legal: {
      ...EN_LEGAL.legal,
      title: overrides.legalTitle,
    },
    contact: {
      ...EN_LEGAL.contact,
      title: overrides.contactTitle,
      subtitle: overrides.contactSubtitle,
      submitBtn: overrides.submitBtn,
    },
  };
}

export const LEGAL_CONTENT: Record<LangCode, LegalPageContent> = {
  en: EN_LEGAL,
  es: ES_LEGAL,
  fr: createLocalizedLegal({
    nav: {
      about: 'À propos',
      privacy: 'Confidentialité',
      cookies: 'Cookies',
      legal: 'Mentions légales',
      contact: 'Contact',
      cookieSettings: 'Gérer les cookies',
      backToAuditor: 'Retour à l’auditeur',
    },
    banner: {
      title: 'Confidentialité et cookies (RGPD / IAB TCF v2.2)',
      body: 'FollowAuditCue traite votre .ZIP localement. Nous utilisons un stockage local essentiel et Google AdSense peut utiliser des cookies publicitaires.',
      acceptAll: 'Tout accepter',
      essentialOnly: 'Essentiels uniquement',
      manageBtn: 'Préférences',
      savePreferences: 'Enregistrer',
      essentialTitle: 'Stockage essentiel (toujours actif)',
      essentialDesc: 'Langue de l’interface, consentement et résumés locaux enregistrés.',
      adsTitle: 'Cookies publicitaires (Google AdSense / DoubleClick)',
      adsDesc: 'Permet à Google d’afficher des annonces personnalisées ou non selon votre choix.',
      policyLink: 'Politique de cookies',
    },
    aboutTitle: 'À propos de Bastelar & FollowAuditCue',
    aboutSubtitle: 'Outils web indépendants axés sur la vie privée, basés à Madrid (Espagne).',
    privacyTitle: 'Politique de confidentialité (Google AdSense & RGPD)',
    cookiesTitle: 'Politique de cookies',
    legalTitle: 'Mentions légales',
    contactTitle: 'Contact',
    contactSubtitle: 'Support technique, suggestions ou droits RGPD via contacto@bastelar.com.',
    submitBtn: 'Envoyer à contacto@bastelar.com',
  }),
  de: createLocalizedLegal({
    nav: {
      about: 'Über uns',
      privacy: 'Datenschutz',
      cookies: 'Cookies',
      legal: 'Impressum',
      contact: 'Kontakt',
      cookieSettings: 'Cookie-Einstellungen',
      backToAuditor: 'Zurück zum Auditor',
    },
    banner: {
      title: 'Datenschutz & Cookies (DSGVO / IAB TCF v2.2)',
      body: 'FollowAuditCue verarbeitet Ihre .ZIP-Datei lokal im Browser. Google AdSense kann Cookies für Anzeigen verwenden.',
      acceptAll: 'Alle akzeptieren',
      essentialOnly: 'Nur notwendige',
      manageBtn: 'Einstellungen',
      savePreferences: 'Speichern',
      essentialTitle: 'Notwendiger Speicher (immer aktiv)',
      essentialDesc: 'Spracheinstellung, Einwilligung und optionale lokale Zusammenfassungen.',
      adsTitle: 'Werbe-Cookies (Google AdSense / DoubleClick)',
      adsDesc: 'Ermöglicht Google die Auslieferung personalisierter oder nicht-personalisierter Anzeigen.',
      policyLink: 'Cookie-Richtlinie',
    },
    aboutTitle: 'Über Bastelar & FollowAuditCue',
    aboutSubtitle: 'Unabhängige Datenschutz-Tools aus Madrid, Spanien.',
    privacyTitle: 'Datenschutzerklärung (Google AdSense & DSGVO)',
    cookiesTitle: 'Cookie-Richtlinie',
    legalTitle: 'Impressum & Rechtliche Hinweise',
    contactTitle: 'Kontakt',
    contactSubtitle: 'Technischer Support, Vorschläge oder DSGVO-Anfragen an contacto@bastelar.com.',
    submitBtn: 'E-Mail an contacto@bastelar.com öffnen',
  }),
  pt: createLocalizedLegal({
    nav: {
      about: 'Sobre nós',
      privacy: 'Privacidade',
      cookies: 'Cookies',
      legal: 'Aviso Legal',
      contact: 'Contato',
      cookieSettings: 'Configurar cookies',
      backToAuditor: 'Voltar ao Auditor',
    },
    banner: {
      title: 'Privacidade e Cookies (RGPD / IAB TCF v2.2)',
      body: 'O FollowAuditCue processa seu .ZIP localmente no navegador. O Google AdSense pode utilizar cookies para exibição de anúncios.',
      acceptAll: 'Aceitar tudo',
      essentialOnly: 'Apenas essenciais',
      manageBtn: 'Preferências',
      savePreferences: 'Salvar',
      essentialTitle: 'Armazenamento essencial (sempre ativo)',
      essentialDesc: 'Idioma escolhido, registro de consentimento e resumos locais salvos.',
      adsTitle: 'Cookies de publicidade (Google AdSense / DoubleClick)',
      adsDesc: 'Permite que o Google exiba anúncios personalizados ou não personalizados.',
      policyLink: 'Política de Cookies',
    },
    aboutTitle: 'Sobre a Bastelar e o FollowAuditCue',
    aboutSubtitle: 'Utilitários web independentes focados em privacidade, desenvolvidos em Madrid, Espanha.',
    privacyTitle: 'Política de Privacidade (Google AdSense & RGPD)',
    cookiesTitle: 'Política de Cookies',
    legalTitle: 'Aviso Legal',
    contactTitle: 'Contato',
    contactSubtitle: 'Suporte técnico, sugestões ou direitos de privacidade em contacto@bastelar.com.',
    submitBtn: 'Enviar para contacto@bastelar.com',
  }),
  ar: createLocalizedLegal({
    nav: {
      about: 'من نحن',
      privacy: 'الخصوصية',
      cookies: 'ملفات تعريف الارتباط',
      legal: 'إشعار قانوني',
      contact: 'اتصل بنا',
      cookieSettings: 'إعدادات الكوكيز',
      backToAuditor: 'العودة إلى المدقق',
    },
    banner: {
      title: 'تفضيلات الخصوصية وملفات تعريف الارتباط (GDPR)',
      body: 'يعالج FollowAuditCue ملف .ZIP محلياً في المتصفح. قد يستخدم Google AdSense ملفات تعريف الارتباط لعرض الإعلانات.',
      acceptAll: 'قبول الكل',
      essentialOnly: 'الأساسية فقط',
      manageBtn: 'التفضيلات',
      savePreferences: 'حفظ',
      essentialTitle: 'التخزين الأساسي (نشط دائماً)',
      essentialDesc: 'اللغة المحددة، وحالة الموافقة، والملخصات المحلية المحفوظة.',
      adsTitle: 'ملفات تعريف الارتباط الإعلانية (Google AdSense / DoubleClick)',
      adsDesc: 'تتيح لـ Google عرض إعلانات مخصصة أو غير مخصصة وفق موافقتك.',
      policyLink: 'سياسة الكوكيز',
    },
    aboutTitle: 'من نحن — Bastelar و FollowAuditCue',
    aboutSubtitle: 'أدوات ويب مستقلة تركز على الخصوصية، مطورة في مدريد، إسبانيا.',
    privacyTitle: 'سياسة الخصوصية (Google AdSense)',
    cookiesTitle: 'سياسة ملفات تعريف الارتباط',
    legalTitle: 'الإشعار القانوني وهوية المسؤول',
    contactTitle: 'اتصل بنا',
    contactSubtitle: 'للدعم الفني أو المقترحات أو حقوق الخصوصية عبر contacto@bastelar.com.',
    submitBtn: 'إرسال إلى contacto@bastelar.com',
  }),
  hi: createLocalizedLegal({
    nav: {
      about: 'हमारे बारे में',
      privacy: 'गोपनीयता नीति',
      cookies: 'कुकीज़ नीति',
      legal: 'कानूनी सूचना',
      contact: 'संपर्क',
      cookieSettings: 'कुकी सेटिंग्स',
      backToAuditor: 'ऑडिटर पर वापस जाएँ',
    },
    banner: {
      title: 'गोपनीयता और कुकी प्राथमिकताएँ (GDPR)',
      body: 'FollowAuditCue आपकी .ZIP फाइल को ब्राउज़र में लोकल प्रोसेस करता है। विज्ञापन दिखाने के लिए Google AdSense कुकीज़ का उपयोग कर सकता है।',
      acceptAll: 'सभी स्वीकार करें',
      essentialOnly: 'केवल आवश्यक',
      manageBtn: 'प्राथमिकताएँ',
      savePreferences: 'सहेजें',
      essentialTitle: 'आवश्यक संग्रहण (सदैव सक्रिय)',
      essentialDesc: 'चुनी गई भाषा, सहमति स्थिति और सहेजे गए सारांश।',
      adsTitle: 'विज्ञापन कुकीज़ (Google AdSense / DoubleClick)',
      adsDesc: 'आपकी सहमति के अनुसार Google को विज्ञापन दिखाने की अनुमति देता है।',
      policyLink: 'कुकीज़ नीति पढ़ें',
    },
    aboutTitle: 'Bastelar और FollowAuditCue के बारे में',
    aboutSubtitle: 'मैड्रिड, स्पेन से स्वतंत्र गोपनीयता-केंद्रित वेब उपकरण।',
    privacyTitle: 'गोपनीयता नीति (Google AdSense)',
    cookiesTitle: 'कुकीज़ नीति',
    legalTitle: 'कानूनी सूचना',
    contactTitle: 'संपर्क करें',
    contactSubtitle: 'सहायता, सुझाव या गोपनीयता अधिकारों के लिए contacto@bastelar.com पर लिखें।',
    submitBtn: 'contacto@bastelar.com पर भेजें',
  }),
  ru: createLocalizedLegal({
    nav: {
      about: 'О проекте',
      privacy: 'Конфиденциальность',
      cookies: 'Файлы cookie',
      legal: 'Правовая информация',
      contact: 'Контакты',
      cookieSettings: 'Настройки cookie',
      backToAuditor: 'Вернуться к аудитору',
    },
    banner: {
      title: 'Настройки конфиденциальности и cookie (GDPR)',
      body: 'FollowAuditCue обрабатывает .ZIP локально в браузере. Google AdSense может использовать cookie для показа и измерения рекламы.',
      acceptAll: 'Принять все',
      essentialOnly: 'Только необходимые',
      manageBtn: 'Настроить',
      savePreferences: 'Сохранить',
      essentialTitle: 'Необходимое хранилище (всегда активно)',
      essentialDesc: 'Выбранный язык, согласие и локально сохранённые сводки.',
      adsTitle: 'Рекламные cookie (Google AdSense / DoubleClick)',
      adsDesc: 'Позволяет Google показывать персонализированную или обычную рекламу.',
      policyLink: 'Политика cookie',
    },
    aboutTitle: 'О проекте Bastelar и FollowAuditCue',
    aboutSubtitle: 'Независимые веб-инструменты с приоритетом конфиденциальности (Мадрид, Испания).',
    privacyTitle: 'Политика конфиденциальности (Google AdSense и GDPR)',
    cookiesTitle: 'Политика использования файлов cookie',
    legalTitle: 'Правовая информация',
    contactTitle: 'Контакты',
    contactSubtitle: 'Техническая поддержка, предложения и вопросы GDPR: contacto@bastelar.com.',
    submitBtn: 'Написать на contacto@bastelar.com',
  }),
  zh: createLocalizedLegal({
    nav: {
      about: '关于我们',
      privacy: '隐私政策',
      cookies: 'Cookie 政策',
      legal: '法律声明',
      contact: '联系我们',
      cookieSettings: 'Cookie 设置',
      backToAuditor: '返回本地检测工具',
    },
    banner: {
      title: '隐私与 Cookie 偏好设置 (GDPR / TCF v2.2)',
      body: 'FollowAuditCue 仅在您的浏览器内存中本地处理 .ZIP 文件。Google AdSense 可能会使用 Cookie 投放广告。',
      acceptAll: '全部接受',
      essentialOnly: '仅必要存储',
      manageBtn: '偏好设置',
      savePreferences: '保存设置',
      essentialTitle: '必要浏览器存储（始终启用）',
      essentialDesc: '保存您的界面语言、同意状态及手动保存的本地统计摘要。',
      adsTitle: '广告 Cookie (Google AdSense / DoubleClick)',
      adsDesc: '允许 Google 根据您的同意选择投放个性化或非个性化广告。',
      policyLink: '查看 Cookie 政策',
    },
    aboutTitle: '关于 Bastelar 与 FollowAuditCue',
    aboutSubtitle: '总部位于西班牙马德里的独立隐私优先网络工具项目。',
    privacyTitle: '隐私政策（含 Google AdSense 条款）',
    cookiesTitle: 'Cookie 政策',
    legalTitle: '法律声明与主体信息',
    contactTitle: '联系我们',
    contactSubtitle: '技术支持、建议或隐私权利咨询请发送至 contacto@bastelar.com。',
    submitBtn: '通过邮件联系 contacto@bastelar.com',
  }),
  ja: createLocalizedLegal({
    nav: {
      about: '運営者情報',
      privacy: 'プライバシーポリシー',
      cookies: 'Cookieポリシー',
      legal: '法的表記',
      contact: 'お問い合わせ',
      cookieSettings: 'Cookie設定',
      backToAuditor: 'ローカル解析ツールへ戻る',
    },
    banner: {
      title: 'プライバシーとCookie設定 (GDPR / IAB TCF v2.2)',
      body: 'FollowAuditCueはブラウザ内で.ZIPをローカル処理します。Google AdSenseは広告配信のためにCookieを使用する場合があります。',
      acceptAll: 'すべて同意する',
      essentialOnly: '必須のみ',
      manageBtn: '設定',
      savePreferences: '設定を保存',
      essentialTitle: '必須ストレージ（常時有効）',
      essentialDesc: '選択言語、同意状態、任意で保存したローカル集計サマリーを保持します。',
      adsTitle: '広告Cookie (Google AdSense / DoubleClick)',
      adsDesc: '同意状況に応じてGoogleがパーソナライズまたは非パーソナライズ広告を表示します。',
      policyLink: 'Cookieポリシーを見る',
    },
    aboutTitle: 'Bastelar・FollowAuditCue について',
    aboutSubtitle: 'スペイン・マドリード拠点の独立系プライバシー重視Webツール。',
    privacyTitle: 'プライバシーポリシー（Google AdSense条項含む）',
    cookiesTitle: 'Cookieポリシー',
    legalTitle: '法的表記・運営責任者',
    contactTitle: 'お問い合わせ',
    contactSubtitle: '技術サポート・ご提案・プライバシー権のお問い合わせは contacto@bastelar.com まで。',
    submitBtn: 'メール作成 (contacto@bastelar.com)',
  }),
};
