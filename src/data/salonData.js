// Central single-source-of-truth configuration for DETOX MENS SALON.
// Update any editable fields below once verified on the live Google Business Profile.

export const SALON_INFO = {
  name: 'DETOX MENS SALON',
  displayBrand: 'DETOX',
  subtitle: 'Professional Salon for Men',
  tagline: 'Refresh Your Look. Redefine Your Style.',
  city: 'Erode',
  state: 'Tamil Nadu',
  country: 'India',
  locationShort: 'Erode, Tamil Nadu, India',
  // Verified from the uploaded original Detox Men's Salon logo card:
  addressLine1: 'Akilmedu 4th Street, Sait Colony',
  addressLine2: 'Erode – 638001, Tamil Nadu, India',
  fullAddress: 'Akilmedu 4th Street, Sait Colony, Erode – 638001, Tamil Nadu, India',
  // Primary WhatsApp & contact number specified in project brief:
  contactNumber: '9865856161',
  contactNumberFormatted: '+91 98658 56161',
  whatsappNumber: '919865856161',
  // Alternate number printed on the uploaded logo artwork (swap above if preferred):
  logoCardNumber: '63853 26161',
  logoCardNumberFormatted: '+91 63853 26161',
  // Opening hours placeholder — update with exact verified Google Business Profile timings:
  openingHours: {
    verified: false,
    display: 'Confirm daily hours via Google or WhatsApp',
    note: 'Please check our Google Business Profile or message us on WhatsApp for today’s exact timings.',
  },
  // Google Business Profile links
  googleProfileUrl: 'https://share.google/W4P5nWzeiAlLSgt2i',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Detox+Mens+Salon+Akilmedu+4th+Street+Sait+Colony+Erode+638001',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Detox%20Mens%20Salon%20Akilmedu%204th%20Street%20Sait%20Colony%20Erode%20638001&t=&z=16&ie=UTF8&iwloc=&output=embed',
  // Add verified Instagram / Facebook URLs when ready:
  socialLinks: {
    instagram: '',
    facebook: '',
  },
  // Verified Google rating & review count — leave null until synced via authorized Google Places API or verified manually.
  googleRating: {
    verified: false,
    score: null,
    reviewCount: null,
  },
  // Place ONLY genuine verified Google reviews here (or hydrate via an authorized Google Places API backend).
  // Shape: { id, author, rating, date, text, verified: true }
  verifiedReviews: [],
};

export const SALON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  name: SALON_INFO.name,
  description:
    "Premium men's grooming salon in Erode, Tamil Nadu offering professional haircuts, modern fade hairstyles, beard styling, hair spa, facial care and hair colouring.",
  url: 'https://detoxmenssalon.in',
  telephone: `+91-${SALON_INFO.contactNumber}`,
  image: 'https://detoxmenssalon.in/images/salon-interior.jpg',
  address: {
    '@type': 'PostalAddress',
    streetAddress: SALON_INFO.addressLine1,
    addressLocality: SALON_INFO.city,
    addressRegion: SALON_INFO.state,
    postalCode: '638001',
    addressCountry: 'IN',
  },
  areaServed: {
    '@type': 'City',
    name: 'Erode',
  },
  sameAs: [SALON_INFO.googleProfileUrl],
};

export const NAV_LINKS = [
  { name: 'HOME', path: '/' },
  { name: 'ABOUT US', path: '/about' },
  { name: 'GALLERY', path: '/gallery' },
  { name: 'REVIEWS', path: '/reviews' },
  { name: 'BOOK A SLOT', path: '/book' },
];

export const SERVICES = [
  {
    id: 'haircut-styling',
    title: 'Haircut and Styling',
    shortLabel: 'Haircuts',
    description:
      'Precision scissor cuts, modern fades, taper styles and tailored finishes suited to your face shape and daily routine.',
    image: '/images/hero-haircut.jpg',
    imagePosition: 'object-center',
    alt: 'Barber crafting a modern men’s taper fade haircut at DETOX MENS SALON in Erode',
    icon: 'Scissors',
    highlights: ['Low, Mid & High Fades', 'Taper & Classic Cuts', 'Style Finish'],
  },
  {
    id: 'beard-styling',
    title: 'Beard Styling',
    shortLabel: 'Beard',
    description:
      'Clean beard shaping, crisp line-ups and structured trimming designed to frame your jawline with balanced sharpness.',
    image: '/images/beard-portrait.jpg',
    imagePosition: 'object-[center_22%]',
    alt: 'Men’s sculpted full beard and classic side-part grooming style in Erode',
    icon: 'Razor',
    highlights: ['Precision Shaping', 'Clean Line-Up', 'Structured Trim'],
  },
  {
    id: 'hair-spa',
    title: 'Hair Spa',
    shortLabel: 'Hair Care',
    description:
      'Restorative scalp care and nourishing conditioning sessions to refresh tired hair and restore natural softness and shine.',
    image: '/images/service-hairspa.jpg',
    imagePosition: 'object-center',
    alt: 'Relaxing men’s hair spa and scalp treatment in a calm Erode salon interior',
    icon: 'Sparkles',
    highlights: ['Scalp Relaxation', 'Deep Conditioning', 'Hair Nourishment'],
  },
  {
    id: 'facial-skincare',
    title: 'Facial and Skin Care',
    shortLabel: 'Skin Care',
    description:
      'Revitalising men’s facials and face cleanups tailored to refresh skin texture, soothe fatigue and brighten your look.',
    image: '/images/service-facial.jpg',
    imagePosition: 'object-center',
    alt: 'Men’s botanical facial skincare session at DETOX MENS SALON in Erode',
    icon: 'Leaf',
    highlights: ['Botanical Care', 'Deep Cleanup', 'Skin Refresh'],
  },
  {
    id: 'hair-colouring',
    title: 'Hair Colouring',
    shortLabel: 'Colour',
    description:
      'Natural-looking grey blending, rich tones and refined colour finishes applied with attentive care and glossy results.',
    image: '/images/service-colouring.jpg',
    imagePosition: 'object-[center_20%]',
    alt: 'Professional men’s hair colouring and glossy styling in Erode',
    icon: 'Palette',
    highlights: ['Natural Blending', 'Tone Consultation', 'Glossy Finish'],
  },
  {
    id: 'professional-grooming',
    title: 'Professional Grooming',
    shortLabel: 'Complete Care',
    description:
      'A thoughtful head-to-toe grooming experience uniting haircut, beard detailing and refresh care in one calm visit.',
    image: '/images/salon-interior.jpg',
    imagePosition: 'object-center',
    alt: 'Calm luxury men’s salon interior atmosphere at DETOX MENS SALON Erode',
    icon: 'Crown',
    highlights: ['Tailored Session', 'Modern Techniques', 'Refined Finish'],
  },
];

export const BOOKING_SERVICES = [
  'Haircut and Styling',
  'Beard Styling',
  'Hair Spa',
  'Facial',
  'Hair Colouring',
  'Other',
];

export const WHY_CHOOSE_FEATURES = [
  {
    title: 'Professional Grooming Experience',
    description:
      'Thoughtful, attentive service built around modern technique, hygiene and calm precision.',
    icon: 'Award',
  },
  {
    title: 'Modern Haircut Styles',
    description:
      'From crisp taper fades and textured crops to timeless executive cuts crafted for today.',
    icon: 'Scissors',
  },
  {
    title: 'Customer-Focused Service',
    description:
      'We listen first—understanding your preferences, hair texture and desired finish before every cut.',
    icon: 'HeartHandshake',
  },
  {
    title: 'Comfortable Salon Environment',
    description:
      'Step into a bright, spotless and welcoming grooming space designed to help you unwind in Erode.',
    icon: 'Sofa',
  },
  {
    title: 'Personalized Styling',
    description:
      'Practical styling guidance and grooming recommendations matched to your individual look.',
    icon: 'UserCheck',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Haircuts',
  'Beard Styles',
  'Hair Styling',
  'Salon Interior',
];

// Editorial placeholder imagery until original DETOX MENS SALON photographs are supplied.
export const GALLERY_ITEMS = [
  {
    id: 'g-1',
    title: 'Signature Taper Fade',
    category: 'Haircuts',
    subtitle: 'Modern Fade • Precision Finish',
    image: '/images/hero-haircut.jpg',
    alt: 'Modern taper fade men’s haircut in progress at DETOX MENS SALON Erode',
    aspect: 'tall',
    placeholder: true,
  },
  {
    id: 'g-2',
    title: 'Sculpted Full Beard & Side Part',
    category: 'Beard Styles',
    subtitle: 'Clean Fade • Balanced Framing',
    image: '/images/beard-portrait.jpg',
    alt: 'Editorial portrait of a South Asian man with a cleanly sculpted beard and side part',
    aspect: 'tall',
    placeholder: true,
  },
  {
    id: 'g-3',
    title: 'Modern Minimalist Salon Space',
    category: 'Salon Interior',
    subtitle: 'Backlit Mirrors • Serene Daylight',
    image: '/images/salon-interior.jpg',
    alt: 'Luxury light-green and white minimalist men’s salon interior ambience',
    aspect: 'wide',
    placeholder: true,
  },
  {
    id: 'g-4',
    title: 'Natural Colour & Gloss Styling',
    category: 'Hair Styling',
    subtitle: 'Comb Finish • Rich Shine',
    image: '/images/service-colouring.jpg',
    alt: 'Barber styling glossy dark coloured men’s hair in a bright modern salon',
    aspect: 'wide',
    placeholder: true,
  },
  {
    id: 'g-5',
    title: 'Restorative Hair Spa Ritual',
    category: 'Hair Styling',
    subtitle: 'Scalp Care • Deep Relaxation',
    image: '/images/service-hairspa.jpg',
    alt: 'Relaxing men’s hair spa and scalp massage treatment in crisp white linens',
    aspect: 'wide',
    placeholder: true,
  },
  {
    id: 'g-6',
    title: 'Botanical Skin Care Facial',
    category: 'Hair Styling',
    subtitle: 'Pale Clay Mask • Skin Refresh',
    image: '/images/service-facial.jpg',
    alt: 'Professional men’s botanical clay facial skincare treatment in Erode',
    aspect: 'wide',
    placeholder: true,
  },
];

export const EXPERIENCE_PILLARS = [
  {
    title: 'Hygiene & Calm Ambience',
    description:
      'Clean workstations, fresh linens and a serene atmosphere designed so every appointment feels unhurried.',
  },
  {
    title: 'Tailored Consultation',
    description:
      'Every haircut and beard trim begins with listening carefully to your preferred style and comfort level.',
  },
  {
    title: 'Consistent Craftsmanship',
    description:
      'Attention to crisp fade blends, balanced contours and polished everyday styling that grows out cleanly.',
  },
];
