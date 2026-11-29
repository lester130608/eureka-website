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

    'home.cta_tour': 'Schedule a visit',
    'home.cta_parents': 'For Parents',
    'home.sch.ftc': 'Florida Tax Credit Scholarship (FTC)',
    'home.sch.feseo': 'Family Empowerment Scholarship for Educational Options (FES-EO)',
    'home.sch.fesua': 'Family Empowerment Scholarship for Students with Unique Abilities (FES-UA)',
    'home.sch.pep': 'Personalized Education Program (PEP)',
    'home.sch.elc': 'School Readiness and VPK (Early Learning Coalition)',
    'home.childcare_line': 'Eureka is also a daycare, for children from infants to school age.',
    'home.childcare_link': 'See daycare rates',
    'home.donate_title': 'Support Eureka',
    'tuition.title': 'School Year 2026-2027',
    'tuition.second_paragraph': 'The amounts below are the full price before scholarships. Our office helps you find out which scholarship fits your child and how to apply.',
    'tuition.scholarship_share': 'More than {share} of our families pay for school with a Florida scholarship.',
    'tuition.childcare_link': 'Looking for daycare rates? See the Daycare page.',
    'tuition.col.name': 'Name of Tuition',
    'tuition.col.grades': 'Grades',
    'tuition.col.amount': 'Amount',
    'tuition.col.fee_category': 'Fee Category',
    'tuition.col.fee_name': 'Name of Fee',

    'parents.title': 'For Parents',
    'parents.lead': 'Everything a family needs, in one place.',
    'parents.daily': 'Day to day',
    'parents.hours': 'School hours',
    'parents.hours.text': 'Classes: {school} · Arrival from {arrival} · Before school care: {before} · After school care: {after}',
    'parents.calendar': 'School calendar',
    'parents.calendar.text': 'First and last day, holidays, recess and teacher planning days.',
    'parents.childcare': 'Daycare, before and after school care',
    'parents.childcare.text': 'Weekly rates by age, VPK and care before and after class.',
    'parents.absence': 'Report an absence',
    'parents.absence.text': 'Call or email the office before the school day starts.',
    'parents.money': 'Scholarships and payments',
    'parents.scholarships.text': 'The scholarships we accept and how we help you apply.',
    'parents.tuition.text': 'Tuition and fees for this school year.',
    'parents.stepup': 'Step Up For Students login',
    'parents.stepup.text': 'Sign in to your scholarship account. Opens another site.',
    'parents.howtopay': 'How to pay the school',
    'parents.howtopay.text': 'We accept Zelle, card, cash or check.',
    'parents.enroll': 'Enrollment',
    'parents.admissions.text': 'How enrollment works and how to schedule a tour.',
    'parents.interest': 'Interest form',
    'parents.interest.text': 'Tell us about your child and we will contact you.',
    'parents.faq.text': 'Answers to the questions we hear most.',
    'parents.contact': 'Talk to us',
    'parents.contact.text': 'Office hours: Monday to Friday, 9 a.m. to 4 p.m.',

    'calendar.title': 'School Calendar',
    'calendar.lead': 'Important dates for the {year} school year.',
    'calendar.date': 'Date',
    'calendar.event': 'Event',
    'calendar.type.school': 'School',
    'calendar.type.holiday': 'Holiday, no school',
    'calendar.type.recess': 'Recess, no school',
    'calendar.type.planning': 'Planning day, no school',

    'childcare.title': 'Daycare',
    'childcare.lead': 'Eureka also cares for children from infants to school age. We accept School Readiness (ELC) and VPK.',
    'childcare.rates': 'Private pay rates {year}',
    'childcare.age': 'Age group',
    'childcare.full': 'Full time, per week',
    'childcare.part': 'Part time, per week',
    'childcare.group.infants': 'Infants',
    'childcare.group.toddlers': 'Toddlers',
    'childcare.group.twos': '2-year-olds',
    'childcare.group.pre3': 'Preschool 3',
    'childcare.group.pre4': 'Preschool 4',
    'childcare.group.pre5': 'Preschool 5',
    'childcare.group.school': 'School age',
    'childcare.vpk': 'VPK (Preschool 4 and 5)',
    'childcare.vpk.full': 'Full time, per week',
    'childcare.vpk.part': 'Part time, per week',
    'childcare.ba': 'Before and after school (Preschool 4, 5 and school age)',
    'childcare.ba.before': 'Before school, per week',
    'childcare.ba.after': 'After school, per week',
    'childcare.ba.both': 'Before and after school, per week',
    'childcare.other': 'Other rates',
    'childcare.dropin': 'Drop-in, per day (all ages)',
    'childcare.registration': 'Registration fee, per year',
    'childcare.help': 'Call us to check availability and to find out if your family qualifies for School Readiness or VPK.',
    'childcare.license': 'License',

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

    'home.cta_tour': 'Solicitar una visita',
    'home.cta_parents': 'Para Padres',
    'home.sch.ftc': 'Beca de Crédito Fiscal de Florida (FTC)',
    'home.sch.feseo': 'Beca Family Empowerment para Opciones Educativas (FES-EO)',
    'home.sch.fesua': 'Beca Family Empowerment para Estudiantes con Habilidades Únicas (FES-UA)',
    'home.sch.pep': 'Programa de Educación Personalizada (PEP)',
    'home.sch.elc': 'School Readiness y VPK (Early Learning Coalition)',
    'home.childcare_line': 'Eureka también es daycare, para niños desde bebés hasta edad escolar.',
    'home.childcare_link': 'Ver tarifas del daycare',
    'home.donate_title': 'Apoye a Eureka',
    'tuition.title': 'Año escolar 2026-2027',
    'tuition.fees': 'Cuotas',
    'tuition.first_paragraph': 'Eureka Educational Academy es una escuela privada que acepta las siguientes becas:',
    'tuition.second_paragraph': 'Los montos de abajo son el precio completo antes de las becas. Nuestra oficina le ayuda a saber qué beca corresponde a su hijo y cómo solicitarla.',
    'tuition.sixth_paragraph': 'Podemos darle más información sobre las becas disponibles y sobre cómo recibir ayuda durante el proceso de solicitud.',

    'tuition.scholarship_share': 'Más del {share} de nuestras familias paga la escuela con una beca de Florida.',
    'tuition.childcare_link': '¿Busca las tarifas del daycare? Vea la página de Daycare.',
    'tuition.col.name': 'Concepto',
    'tuition.col.grades': 'Grados',
    'tuition.col.amount': 'Monto',
    'tuition.col.fee_category': 'Categoría',
    'tuition.col.fee_name': 'Cuota',

    'parents.title': 'Para Padres',
    'parents.lead': 'Todo lo que una familia necesita, en un solo lugar.',
    'parents.daily': 'Día a día',
    'parents.hours': 'Horario',
    'parents.hours.text': 'Clases: {school} · Llegada desde las {arrival} · Cuidado antes de clases: {before} · Cuidado después de clases: {after}',
    'parents.calendar': 'Calendario escolar',
    'parents.calendar.text': 'Primer y último día, feriados, recesos y días de planificación.',
    'parents.childcare': 'Daycare y cuidado antes y después de clases',
    'parents.childcare.text': 'Tarifas semanales por edad, VPK y cuidado antes y después de clases.',
    'parents.absence': 'Avisar una ausencia',
    'parents.absence.text': 'Llame o escriba a la oficina antes de que empiece el día de clases.',
    'parents.money': 'Becas y pagos',
    'parents.scholarships.text': 'Las becas que aceptamos y cómo le ayudamos a solicitarlas.',
    'parents.tuition.text': 'Matrícula y cuotas de este año escolar.',
    'parents.stepup': 'Acceso a Step Up For Students',
    'parents.stepup.text': 'Entre a su cuenta de beca. Abre otro sitio.',
    'parents.howtopay': 'Cómo pagar a la escuela',
    'parents.howtopay.text': 'Aceptamos Zelle, tarjeta, efectivo o cheque.',
    'parents.enroll': 'Inscripción',
    'parents.admissions.text': 'Cómo funciona la inscripción y cómo pedir una visita.',
    'parents.interest': 'Formulario de interés',
    'parents.interest.text': 'Cuéntenos de su hijo y le contactamos.',
    'parents.faq.text': 'Respuestas a las preguntas más comunes.',
    'parents.contact': 'Hable con nosotros',
    'parents.contact.text': 'Horario de oficina: lunes a viernes, de 9 a.m. a 4 p.m.',

    'calendar.title': 'Calendario escolar',
    'calendar.lead': 'Fechas importantes del año escolar {year}.',
    'calendar.date': 'Fecha',
    'calendar.event': 'Evento',
    'calendar.type.school': 'Clases',
    'calendar.type.holiday': 'Feriado, sin clases',
    'calendar.type.recess': 'Receso, sin clases',
    'calendar.type.planning': 'Planificación, sin clases',

    'childcare.title': 'Daycare',
    'childcare.lead': 'Eureka también cuida a niños desde bebés hasta edad escolar. Aceptamos School Readiness (ELC) y VPK.',
    'childcare.rates': 'Tarifas de pago privado {year}',
    'childcare.age': 'Grupo de edad',
    'childcare.full': 'Tiempo completo, por semana',
    'childcare.part': 'Medio tiempo, por semana',
    'childcare.group.infants': 'Bebés (infants)',
    'childcare.group.toddlers': 'Toddlers',
    'childcare.group.twos': '2 años',
    'childcare.group.pre3': 'Preescolar 3',
    'childcare.group.pre4': 'Preescolar 4',
    'childcare.group.pre5': 'Preescolar 5',
    'childcare.group.school': 'Edad escolar',
    'childcare.vpk': 'VPK (Preescolar 4 y 5)',
    'childcare.vpk.full': 'Tiempo completo, por semana',
    'childcare.vpk.part': 'Medio tiempo, por semana',
    'childcare.ba': 'Antes y después de clases (Preescolar 4, 5 y edad escolar)',
    'childcare.ba.before': 'Antes de clases, por semana',
    'childcare.ba.after': 'Después de clases, por semana',
    'childcare.ba.both': 'Antes y después de clases, por semana',
    'childcare.other': 'Otras tarifas',
    'childcare.dropin': 'Por día suelto (todas las edades)',
    'childcare.registration': 'Cuota de inscripción, por año',
    'childcare.help': 'Llámenos para confirmar cupo y saber si su familia califica para School Readiness o VPK.',
    'childcare.license': 'Licencia',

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
