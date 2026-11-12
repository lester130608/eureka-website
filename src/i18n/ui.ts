// Translations.
//
// - `ui` holds the few texts written for the new site, in English and Spanish.
// - `legacy/en.json` and `legacy/es.json` are the text files of the previous
//   Vue site. Every page uses these texts unchanged.
// - `ui` only adds what the previous site did not have: the payments and
//   portal screens, a few labels, and the Spanish version of the Tuition
//   page (the previous site showed that page in English only).
//
// `t(lang, key)` looks in `ui` first, then in the legacy file for that
// language, then falls back to English.

import legacyEn from './legacy/en.json';
import legacyEs from './legacy/es.json';

export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

const ui: Record<Lang, Record<string, string>> = {
  en: {
    'meta.description':
      'Private school in Palmetto Bay, FL for students with special needs, PreK through 12th grade, with therapies integrated into the school day.',
    'skip': 'Skip to content',
    'nav.families': 'Families',
    'nav.teachers': 'Teachers',
    'nav.pay': 'Pay',
    'nav.menu': 'Menu',
    'nav.main': 'Main',
    'nav.language': 'Language',
    'cta.pay': 'Go to payments',
    'cta.signin': 'Sign in',
    'cta.call': 'Call',

    'footer.links': 'Site',
    'footer.phone': 'Phone',
    'footer.fax': 'Fax',

    'pay.title': 'Pay online',
    'pay.lead': 'Pay tuition and other charges in a few minutes. You get the receipt by email.',
    'pay.parent': 'Parent or guardian name',
    'pay.student': 'Student name',
    'pay.email': 'Email for the receipt',
    'pay.what': 'What are you paying?',
    'pay.opt.tuition': 'Monthly tuition',
    'pay.opt.before': 'Before school care',
    'pay.opt.after': 'After school care',
    'pay.opt.registration': 'Registration fee',
    'pay.opt.other': 'Other charge',
    'pay.amount': 'Amount (USD)',
    'pay.method': 'Payment method',
    'pay.card': 'Card',
    'pay.bank': 'Bank account',
    'pay.recurring': 'Repeat this payment every month',
    'pay.continue': 'Continue to secure payment',
    'pay.secure':
      'Card details are entered on the payment processor’s page. The school never sees or stores them.',
    'pay.scholar.title': 'Do you have a scholarship?',
    'pay.scholar.text':
      'The part covered by the scholarship is handled with the school. Here you pay only the difference and additional charges.',
    'pay.how.title': 'How it works',
    'pay.how.1': 'You fill out the form.',
    'pay.how.2': 'You pay on the processor’s secure page.',
    'pay.how.3': 'You receive the receipt and the office sees the payment recorded.',
    'pay.questions': 'Questions about a payment?',

    'portal.title': 'Eureka Portal',
    'portal.lead': 'Each person signs in with their email and sees only what belongs to them.',
    'portal.email': 'Email',
    'portal.password': 'Password',
    'portal.families': 'For families',
    'portal.families.list': 'School announcements|Calendar|Lunch menu|Forms and documents|Payments and receipts|Message the office',
    'portal.teachers': 'For teachers and staff',
    'portal.teachers.list': 'Internal announcements|Staff calendar|Policies and handbooks|Classroom resources|Requests to administration|Staff directory',
    'portal.private.title': 'Private by design',
    'portal.private.text': 'Nothing in the portal appears on Google or on the public part of the site.',
    'portal.access.title': 'The office controls access',
    'portal.access.text': 'The school creates and removes each family and teacher account.',
    'portal.photos.title': 'No student photos',
    'portal.photos.text': 'The site uses illustrations. No images of students are needed.',

    'preview.notice': 'Preview: this feature is not connected yet. Nothing is sent or charged.',
  },
  es: {
    'meta.description':
      'Escuela privada en Palmetto Bay, FL para estudiantes con necesidades especiales, de PreK a 12.º grado, con terapias integradas en el horario escolar.',
    'skip': 'Saltar al contenido',
    'nav.families': 'Familias',
    'nav.teachers': 'Maestros',
    'nav.pay': 'Pagar',
    'nav.menu': 'Menú',
    'nav.main': 'Principal',
    'nav.language': 'Idioma',
    'cta.pay': 'Ir a pagos',
    'cta.signin': 'Iniciar sesión',
    'cta.call': 'Llamar',

    'footer.links': 'Sitio',
    'footer.phone': 'Teléfono',
    'footer.fax': 'Fax',

    'tuition.title': 'Año escolar 2025/2026',
    'tuition.fees': 'Cuotas',
    'tuition.first_paragraph': 'Eureka Educational Academy es una escuela privada que acepta las siguientes becas:',
    'tuition.second_paragraph': 'Las solicitudes ya están abiertas para el año escolar 2025-2026. La fecha límite de renovación es el 30 de abril de 2025 y las solicitudes nuevas deben entregarse antes del 31 de mayo de 2025.',
    'tuition.sixth_paragraph': 'Podemos darle más información sobre las becas disponibles y sobre cómo recibir ayuda durante el proceso de solicitud.',

    'pay.title': 'Pagar en línea',
    'pay.lead': 'Paga la colegiatura y otros cargos en pocos minutos. Te llega el recibo por correo.',
    'pay.parent': 'Nombre del padre o tutor',
    'pay.student': 'Nombre del estudiante',
    'pay.email': 'Correo para el recibo',
    'pay.what': '¿Qué vas a pagar?',
    'pay.opt.tuition': 'Colegiatura mensual',
    'pay.opt.before': 'Cuidado antes de clases',
    'pay.opt.after': 'Cuidado después de clases',
    'pay.opt.registration': 'Cuota de inscripción',
    'pay.opt.other': 'Otro cargo',
    'pay.amount': 'Monto (USD)',
    'pay.method': 'Forma de pago',
    'pay.card': 'Tarjeta',
    'pay.bank': 'Cuenta bancaria',
    'pay.recurring': 'Repetir este pago cada mes',
    'pay.continue': 'Continuar al pago seguro',
    'pay.secure':
      'Los datos de la tarjeta se escriben en la página del procesador de pagos. La escuela nunca los ve ni los guarda.',
    'pay.scholar.title': '¿Tienes beca?',
    'pay.scholar.text':
      'La parte que cubre la beca se gestiona con la escuela. Aquí pagas solo la diferencia y los cargos adicionales.',
    'pay.how.title': 'Cómo funciona',
    'pay.how.1': 'Llenas el formulario.',
    'pay.how.2': 'Pagas en la página segura del procesador.',
    'pay.how.3': 'Recibes el recibo y la oficina ve el pago registrado.',
    'pay.questions': '¿Dudas con un pago?',

    'portal.title': 'Portal Eureka',
    'portal.lead': 'Cada persona entra con su correo y ve solo lo que le corresponde.',
    'portal.email': 'Correo',
    'portal.password': 'Contraseña',
    'portal.families': 'Para las familias',
    'portal.families.list': 'Avisos de la escuela|Calendario|Menú del almuerzo|Formularios y documentos|Pagos y recibos|Mensaje a la oficina',
    'portal.teachers': 'Para maestros y personal',
    'portal.teachers.list': 'Avisos internos|Calendario del personal|Políticas y manuales|Recursos de clase|Solicitudes a la administración|Directorio del personal',
    'portal.private.title': 'Privado por diseño',
    'portal.private.text': 'Nada del portal aparece en Google ni en la parte pública del sitio.',
    'portal.access.title': 'La oficina controla el acceso',
    'portal.access.text': 'La escuela da de alta y de baja cada cuenta de familia y de maestro.',
    'portal.photos.title': 'Sin fotos de estudiantes',
    'portal.photos.text': 'El sitio usa ilustraciones. Ninguna imagen de alumnos es necesaria.',

    'preview.notice': 'Vista previa: esta función todavía no está conectada. No se envía ni se cobra nada.',
  },
};

const legacy: Record<Lang, unknown> = { en: legacyEn, es: legacyEs };

function dig(source: unknown, key: string): string | undefined {
  let node: unknown = source;
  for (const part of key.split('.')) {
    if (node === null || typeof node !== 'object') return undefined;
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === 'string' ? node.trim() : undefined;
}

/** Translate `key` into `lang`. Falls back to English, then to the key itself. */
export function t(lang: Lang, key: string): string {
  return (
    ui[lang][key] ??
    dig(legacy[lang], key) ??
    ui[defaultLang][key] ??
    dig(legacy[defaultLang], key) ??
    key
  );
}

/** Language from the `[...lang]` route parameter (undefined means English). */
export function getLang(param: string | undefined): Lang {
  return param === 'es' ? 'es' : 'en';
}

/** `getStaticPaths` result that builds a page once per language. */
export function langPaths() {
  return [{ params: { lang: undefined } }, { params: { lang: 'es' } }];
}

/** Site path for a language: `/admissions` in English, `/es/admissions` in Spanish. */
export function href(lang: Lang, path: string): string {
  if (lang === defaultLang) return path;
  return path === '/' ? '/es/' : `/es${path}`;
}
