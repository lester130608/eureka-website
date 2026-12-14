// Facts about the school that appear in more than one place.
// Edit here once and every page updates.

export const site = {
  name: 'Eureka Educational Academy',
  url: 'https://www.theeurekaacademy.com',
  address: { street: '9745 SW 184th St.', city: 'Palmetto Bay, FL 33157' },
  phone: '305 420 6690',
  phoneHref: 'tel:+13054206690',
  fax: '305 402 5708',
  email: 'info@theeurekaacademy.com',
  social: {
    facebook: 'https://www.facebook.com/eurekaeducationalacademymiami/',
    instagram: 'https://www.instagram.com/eurekaeducationalacademy/',
  },
  // Contact for reporting professional misconduct (shown on the About page).
  misconductContact: { name: 'DAMARYS CLEMENT', title: 'DIRECTOR', phone: '305 420 6690' },
};

// Tuition and fees for the school (Pre-K to 12). Update once a year.
export const tuition = {
  year: '2026-2027',
  /** Share of families that pay with a scholarship, shown next to the prices. */
  scholarshipShare: '95%',
  rows: [{ name: 'Tuition', nameEs: 'Matrícula', grades: 'Pre-K, K, 1-12', amount: '$31,000.00' }],
  fees: [
    { category: 'Registration', categoryEs: 'Inscripción', name: 'Registration Fee', nameEs: 'Cuota de inscripción', amount: '$250.00' },
    { category: 'Books', categoryEs: 'Libros', name: 'Curriculum Fee', nameEs: 'Cuota de currículo', amount: '$400.00' },
  ],
};

// Daycare (private pay rates). Update once a year.
export const childcare = {
  year: '2026-2027',
  license: 'C11MD3095',
  dropInDaily: '$45',
  registrationYearly: '$250',
  /** Weekly rates by age group. `group` is a key in ui.ts (childcare.group.*). */
  weekly: [
    { group: 'infants', full: '$280', part: '$200' },
    { group: 'toddlers', full: '$260', part: '$190' },
    { group: 'twos', full: '$240', part: '$180' },
    { group: 'pre3', full: '$220', part: '$170' },
    { group: 'pre4', full: '$200', part: '$160' },
    { group: 'pre5', full: '$190', part: '$160' },
    { group: 'school', full: '$190', part: '$160' },
  ],
  vpk: { full: '$200', part: '$140' },
  beforeAfter: { before: '$80', after: '$80', both: '$120' },
};

// School day hours, from the Parent/Student Handbook. Shown on the For Parents page.
export const hours = {
  school: '8:45 a.m. - 3:00 p.m.',
  arrival: '8:30 a.m.',
  beforeCare: '7:00 a.m. - 8:30 a.m.',
  afterCare: '3:00 p.m. - 6:00 p.m.',
};

// Outside sites linked from the For Parents page.
export const parentLinks = {
  stepUpLogin: 'https://www.stepupforstudents.org/logins/',
};

// Scholarship cards on the Scholarships page: image, text keys and "Apply now" link.
export const scholarshipCards = [
  { image: '/images/scholarship-1.jpg', title: 'florida_tax_credit', text: ['florida_tax_credit_description'], apply: 'https://www.stepupforstudents.org/lower-income-scholarships-ftc-fes/' },
  { image: '/images/scholarship-2.jpg', title: 'gardiner_scholarship', text: ['gardiner_scholarship_description1'], apply: 'https://www.stepupforstudents.org/logins/special-needs-login/', interestList: 'https://www.stepupforstudents.org/for-parents/specialneeds/interest-list/' },
  { image: '/images/scholarship-3.jpg', title: 'john_mcKay_scholarship', text: ['john_mcKay_scholarship_description'], apply: 'https://www.floridaschoolchoice.org/Intent/McKayIntent/StudentIntent.aspx/' },
];

// Donation campaign embedded on the home page (same Donorbox form as the previous site).
export const donorbox = {
  title: 'Support Our Summer Program',
  src: 'https://donorbox.org/embed/summer-camp-at-eureka-academy?',
  /** Campaign page, opened by the Donate button on the home page. */
  page: 'https://donorbox.org/summer-camp-at-eureka-academy',
};

export const grades = ['Pre-K', 'K', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];

// EmailJS (same account and templates as the current site). These are public keys.
export const emailjs = {
  serviceId: 'service_6econ5r',
  publicKey: 'QvcnQenEgsjwkKlHV',
  contactTemplate: 'template_mv8mtpa',
  interestTemplate: 'template_fomkbd3',
};

// Office hours for visits and calls (from the FAQ of the previous site).
export const office = { days: 'Monday to Friday', hours: '9:00 a.m. - 4:00 p.m.' };

// Map shown on the Contact page.
export const mapEmbed = 'https://www.google.com/maps?q=9745+SW+184th+St,+Palmetto+Bay,+FL+33157&output=embed';

// Scholarships Eureka accepts (December 2026). `key` points to texts in ui.ts (sc.<key>.*).
// Sources: Florida DOE private school directory and Eureka's 2027-2028 compliance survey;
// program pages on stepupforstudents.org.
export const scholarships = [
  { key: 'private', codes: 'FTC · FES-EO', color: 'bg-blue', toon: 'hand-blue-1', link: 'https://www.stepupforstudents.org/scholarships/private-school/' },
  { key: 'ua', codes: 'FES-UA', color: 'bg-orange', toon: 'hand-orange-1', link: 'https://www.stepupforstudents.org/scholarships/unique-abilities/' },
  { key: 'pep', codes: 'PEP', color: 'bg-sun', toon: 'hand-yellow', link: 'https://www.stepupforstudents.org/scholarships/personalized-education-program/' },
  { key: 'elc', codes: 'School Readiness · VPK', color: 'bg-leaf', toon: 'hand-green', link: '' },
] as const;

// Companies that provide each therapy at the school. Shown on the Therapy page
// when a visitor clicks "Partner provider". Leave `name` empty until confirmed.
export const therapyProviders: Record<string, { name: string; address?: string; phone?: string; website?: string }> = {
  // Contact details from dttcoaching.com (Palmetto Bay office), December 2026.
  aba: { name: 'DTT Coaching Services LLC', address: '9745 SW 184th St, Palmetto Bay, FL 33157', phone: '786 701 2401', website: 'https://dttcoaching.com' },
  // Lester, 7 Dec 2026: show DTT's address and phone for speech (DTT gives the information
  // about speech when it has to do with the school); no website.
  speech: { name: 'CL Speech Therapy, LLC', address: '9745 SW 184th St, Palmetto Bay, FL 33157', phone: '786 701 2401' },
  ot: { name: '' },
};
