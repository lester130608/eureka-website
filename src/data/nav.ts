// Main menu, grouped. Used by the header and the footer.
// `key` is a text key in src/i18n/ui.ts; `path` is the page without language prefix.

export interface NavLink { key: string; path: string }
export interface NavGroup { key: string; path?: string; items?: NavLink[] }

export const nav: NavGroup[] = [
  {
    key: 'nav2.about',
    items: [
      { key: 'nav2.story', path: '/about' },
      { key: 'nav2.philosophy', path: '/philosophy' },
    ],
  },
  {
    key: 'nav2.programs',
    items: [
      { key: 'nav2.therapy', path: '/therapy' },
      { key: 'nav2.daycare', path: '/childcare' },
    ],
  },
  {
    key: 'nav2.admissions',
    items: [
      { key: 'nav2.enroll', path: '/admissions' },
      { key: 'nav2.tuition', path: '/tuition' },
      { key: 'nav2.scholarships', path: '/scholarships' },
      { key: 'nav2.interest', path: '/admissions/apply' },
    ],
  },
  {
    key: 'nav2.parents',
    items: [
      { key: 'nav2.forparents', path: '/parents' },
      { key: 'nav2.calendar', path: '/calendar' },
      { key: 'nav2.faq', path: '/faq' },
      { key: 'nav2.portal', path: '/portal' },
      { key: 'nav2.pay', path: '/pay' },
    ],
  },
  { key: 'nav2.contact', path: '/contact' },
];

/** Button at the end of the menu. */
export const navCta: NavLink = { key: 'home.cta_tour', path: '/admissions#visit' };

/** Links that only appear in the footer. */
export const footerExtra: NavLink[] = [{ key: 'menu.Procurement', path: '/procurement' }];
