// Facts about the school that appear in more than one place.
// Edit here once and every page updates.

export const site = {
  name: 'Eureka Educational Academy',
  url: 'https://www.theeurekaacademy.com',
  address: { street: '9745 SW 184th St.', city: 'Palmetto Bay, FL 33157' },
  phone: '305 420 6690',
  phoneHref: 'tel:+13054206690',
  fax: '305 420 5708',
  email: 'info@theeurekaacademy.com',
  social: {
    facebook: 'https://www.facebook.com/eurekaeducationalacademymiami/',
    instagram: 'https://www.instagram.com/eurekaeducationalacademy/',
  },
  // Contact for reporting professional misconduct (shown on the About page).
  misconductContact: { name: 'DAMARYS CLEMENT', title: 'DIRECTOR', phone: '305 420 6690' },
};

// Tuition and fees, exactly as shown on the previous site.
export const tuition = {
  rows: [{ name: 'Tuition', grades: 'PK, K, 1, 2, 3, 4, 5', amount: '$27,800.00' }],
  fees: [
    { category: 'Registration', name: 'Registration Fee', amount: '$150.00' },
    { category: 'Books', name: 'Curriculum Fee', amount: '$350.00' },
  ],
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
};

export const grades = ['Pre-K', 'K', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];

// EmailJS (same account and templates as the current site). These are public keys.
export const emailjs = {
  serviceId: 'service_6econ5r',
  publicKey: 'QvcnQenEgsjwkKlHV',
  contactTemplate: 'template_mv8mtpa',
  interestTemplate: 'template_fomkbd3',
};
