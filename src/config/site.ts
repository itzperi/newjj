import rates from '../data/rates.json' with { type: 'json' };

// Every business detail lives here. A value still in [BRACKETS] shows as a
// visible TODO in the draft and keeps the whole site out of Google.
const wa = 'Hi Hosur Shed Works, I need a quote for a factory shed.\nSize:\nUse:\nTown:\nLand (own / buying / not yet):\nCrane needed:\nStart date:';
export const site = {
  name: 'Hosur Shed Works',
  // The website's name. Always shown with the business name: "Factory Shed Quote by Hosur Shed Works".
  brand: 'Factory Shed Quote',
  url: 'https://factoryshedquote.com',
  // Use this same description on every page and every listing.
  about: 'Hosur Shed Works takes on factory shed and warehouse projects across Tamil Nadu. A selected contractor from its network builds each shed, and Hosur Shed Works stays the customer\'s point of contact until handover.',
  phoneDisplay: '+91 94444 20367',
  phoneHref: 'tel:+919444420367',
  whatsappBase: 'https://wa.me/919444420367',
  whatsappHref: `https://wa.me/919444420367?text=${encodeURIComponent(wa)}`,
  bookingHref: 'https://cal.com/tharun-mk-ahqptl/15min',
  street: 'Muneeshwar Nagar, ESI Ring Road',
  address: 'Muneeshwar Nagar, ESI Ring Road, Hosur, Tamil Nadu 635109',
  legalOwner: 'Periyanan P',
  contentChecker: 'Periyanan P, Cofounder',
  email: 'perithefounder@gmail.com',
  ga4Id: '',
  // Public profile links (Google Business Profile, directory listings). Add only profiles that exist and are yours.
  profiles: [] as string[],
  // Registrations, shown in the footer when filled. Leave empty if you do not hold one.
  gstin: '',
  udyam: '',
  // Name of the lawyer who has read the contract advice. That section stays off the live site while empty.
  contractReviewer: '',

  // PUBLISH GATE 1. Name and qualification of the licensed engineer who has read
  // the structural and approval pages. Those pages stay unpublished while it is empty.
  engineer: '',
  // Set to true once the contractor has agreed to site photos, video calls and stage payments for owners abroad.
  remoteProjects: false,
};

// PUBLISH GATE 2. A town page goes live only when a contractor is listed here.
// offers: extra services that contractor has confirmed for that town: 'roofing', 'fabrication'.
export type Offer = 'roofing' | 'fabrication';
export type Contractor = { name: string; sameOwner?: boolean; ownCount?: string; offers: Offer[] };
export const contractors: Record<string, Contractor | undefined> = {
  // Same owner as this site, and the 30 years and 500+ sheds: both stated by the owner, 28 December 2026.
  hosur: { name: 'JVP Builders', sameOwner: true, ownCount: '30 years in business and more than 500 sheds built', offers: [] },
  krishnagiri: undefined,
  shoolagiri: undefined,
  ranipet: undefined,
  perundurai: undefined,
  coimbatore: undefined,
  sriperumbudur: undefined,
};
export const offered = (o: Offer) => Object.values(contractors).some((c) => c?.offers.includes(o));

/** `npm run drafts` builds every page, held ones included, into dist-drafts for checking only. */
export const previewing = import.meta.env?.MODE === 'drafts';

export const isMissing = (v: string) => v.trim().startsWith('[');
export const missingDetails = (
  [
    ['Legal owner', site.legalOwner],
    ['Postal address', site.address],
    ['Person who checks the content', site.contentChecker],
    ['Enquiry email', site.email],
  ] as const
).filter(([, v]) => isMissing(v));
const unconfirmedRates = Object.entries(rates.extraSources).filter(([, s]) => !s.confirmed).map(([k]) => `Source for the ${k} rates`);
export const todos = [...missingDetails.map(([label, v]) => `${label} ${v}`), ...unconfirmedRates];
/** While true, every page tells search engines not to list it. */
export const draft = previewing || todos.length > 0;
