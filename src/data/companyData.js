import heroWeldingImg from '../assets/hero-welding.jpg'
import ironGrillImg from '../assets/iron-grill.jpg'
import stainlessSteelImg from '../assets/stainless-steel.jpg'
import steelTrussImg from '../assets/steel-truss.jpg'
import heroEngineeringImg from '../assets/hero-engineering.jpg'
import aboutPrecisionImg from '../assets/about-precision.jpg'
import industryInfrastructureImg from '../assets/industry-infrastructure.jpg'

const OFFICIAL_MAPS_LISTING_URL =
  'https://www.google.com/maps/place/EBI+ENGINEERING+WORKS,+Truss+work+%26+S+S+Work+%26+Grill+work/@10.366518,78.8171638,56m/data=!3m1!1e3!4m6!3m5!1s0x3b0079c7dd27ca9b:0x6fa98f4d9e018af!8m2!3d10.3665641!4d78.8172192!16s%2Fg%2F11h9wdlr9r'

const MAPS_LAT = 10.3665641
const MAPS_LNG = 78.8172192

export const COMPANY_INFO = {
  name: 'EBI Engineering Pvt. Ltd.',
  shortName: 'EBI ENGINEERING',
  listingTitle: 'EBI ENGINEERING WORKS, Truss work & S S Work & Grill work',
  tagline: 'Crafting Steel. Building Strength.',
  addressLines: [
    '49, Subramaniyan Nagar, Maruppani Road,',
    'Near SFS Matriculation School,',
    'Rajagopalapuram, Pudukkottai,',
    'Tamil Nadu – 622003, India.',
  ],
  fullAddress:
    '49, Subramaniyan Nagar, Maruppani Road, Near SFS Matriculation School, Rajagopalapuram, Pudukkottai, Tamil Nadu – 622003, India',
  mapsCoordinates: {
    lat: MAPS_LAT,
    lng: MAPS_LNG,
  },
  mapsUrl: OFFICIAL_MAPS_LISTING_URL,
  mapsEmbedUrl: `https://maps.google.com/maps?q=${MAPS_LAT},${MAPS_LNG}&hl=en&z=18&output=embed`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${MAPS_LAT},${MAPS_LNG}`,
  reviewsUrl: OFFICIAL_MAPS_LISTING_URL,
  phones: [
    { display: '+91 94863 90620', href: 'tel:+919486390620' },
    { display: '+91 90803 30940', href: 'tel:+919080330940' },
  ],
  whatsapp: {
    display: '+91 94863 90620',
    href: 'https://wa.me/919486390620',
  },
  email: {
    display: 'ebi.engineering@gmail.com',
    href: 'mailto:ebi.engineering@gmail.com',
  },
  contactPlaceholders: {
    phone: '+91 94863 90620 || +91 90803 30940',
    whatsapp: '+91 94863 90620',
    email: 'ebi.engineering@gmail.com',
  },
  socials: [
    { label: 'LinkedIn', note: 'Placeholder Link' },
    { label: 'Instagram', note: 'Placeholder Link' },
    { label: 'Facebook', note: 'Placeholder Link' },
  ],
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'work', label: 'Our Work', href: '#work' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const HERO_CONTENT = {
  eyebrow: 'EBI ENGINEERING PVT. LTD. • PUDUKKOTTAI, TAMIL NADU',
  headlineTop: 'CRAFTING STEEL.',
  headlineBottom: 'BUILDING STRENGTH.',
  supportingText:
    'Engineering precision, fabrication expertise, and craftsmanship built to last. We create reliable steel structures and fabrication solutions with quality at every stage.',
  primaryCta: 'Explore Our Expertise',
  secondaryCta: 'Contact Our Team',
  heroImage: heroWeldingImg,
  heroImageAlt: 'EBI Engineering steel fabrication and arc welding sparks workshop',
}

export const ABOUT_CONTENT = {
  index: '01',
  eyebrow: 'ABOUT EBI ENGINEERING',
  heading: 'ENGINEERING BUILT ON CRAFTSMANSHIP.',
  paragraphs: [
    'EBI Engineering Pvt. Ltd. delivers dependable engineering and fabrication solutions with a focus on quality workmanship, precision, structural reliability, and customer requirements.',
    'We combine practical fabrication expertise with attention to detail to create solutions that are built for strength, functionality, and long-term performance.',
  ],
  qualities: [
    { code: 'Q-01', label: 'Quality Craftsmanship' },
    { code: 'Q-02', label: 'Engineering Precision' },
    { code: 'Q-03', label: 'Structural Reliability' },
    { code: 'Q-04', label: 'Practical Expertise' },
    { code: 'Q-05', label: 'Customer-Focused Solutions' },
    { code: 'Q-06', label: 'Attention to Detail' },
  ],
  image: heroEngineeringImg,
  imageAlt: 'Structural steel workshop and precision fabrication equipment',
  detailImage: aboutPrecisionImg,
}

export const EXPERTISE_ITEMS = [
  {
    id: 'welding-works',
    number: '01',
    title: 'Welding Works',
    graphicType: 'welding',
    specCode: 'SPEC // ARC-MIG-TIG',
    description:
      'Professional welding and fabrication solutions for structural, industrial, and customized requirements.',
    details:
      'Executed with controlled penetration, clean weld geometry, and structural joint integrity for both custom fabrications and load-bearing steel assemblies.',
    applications: ['Structural Joints', 'Custom Metal Assemblies', 'Industrial Repairs & Frames'],
    image: heroWeldingImg,
    imageAlt: 'Precision structural steel welding works in Pudukkottai workshop',
  },
  {
    id: 'iron-grill-works',
    number: '02',
    title: 'Iron Grill Works',
    graphicType: 'grill',
    specCode: 'SPEC // ARCH-MS-GRILL',
    description:
      'Durable and carefully crafted iron grills, gates, and metalwork designed for strength, functionality, and appearance.',
    details:
      'Tailored mild steel security grills, architectural gates, and boundary metalwork combining solid structural welds with clean proportions and durable surface preparation.',
    applications: ['Security Window Grills', 'Architectural Gates', 'Custom Ironwork'],
    image: ironGrillImg,
    imageAlt: 'Custom forged architectural iron grill and gate fabrication',
  },
  {
    id: 'stainless-steel-works',
    number: '03',
    title: 'Stainless Steel Works',
    graphicType: 'steel',
    specCode: 'SPEC // SS-304-FINISH',
    description:
      'Precision stainless steel fabrication for customized applications, combining durability, quality finishing, and modern aesthetics.',
    details:
      'Clean TIG-welded stainless steel railings, balustrades, fixtures, and bespoke utility structures finished for corrosion resistance and refined architectural appearance.',
    applications: ['SS Railings & Balustrades', 'Custom Stainless Fixtures', 'Architectural Trim'],
    image: stainlessSteelImg,
    imageAlt: 'Precision brushed stainless steel fabrication and railing assembly',
  },
  {
    id: 'truss-works',
    number: '04',
    title: 'Truss Works',
    graphicType: 'truss',
    specCode: 'SPEC // STRUCT-TRUSS',
    description:
      'Fabrication of dependable steel truss structures designed to support structural requirements with strength and precision.',
    details:
      'Engineered steel roof trusses, shed spans, and structural support framing fabricated with accurate member alignment and solid gusset joinery for long-term load stability.',
    applications: ['Industrial Shed Trusses', 'Roofing Steel Frames', 'Long-Span Supports'],
    image: steelTrussImg,
    imageAlt: 'Heavy structural steel roof truss framework fabrication',
  },
]

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Welding',
  'Iron Grills',
  'Stainless Steel',
  'Truss Structures',
]

/**
 * Illustrative visual showcase representing the core fabrication capabilities.
 * Replace image files in src/assets/ with verified EBI Engineering project photos when ready.
 */
export const PORTFOLIO_ITEMS = [
  {
    id: 'work-welding-structural',
    category: 'Welding',
    code: 'CAPABILITY // WLD-01',
    title: 'Structural Steel Welding & Beam Joinery',
    subtitle: 'Illustrative Showcase — Welding Works',
    description:
      'Heavy-duty structural welding assemblies engineered for clean load transfer, dimensional squareness, and lasting joint integrity.',
    image: heroWeldingImg,
    imageAlt: 'Structural steel arc welding showcase',
    aspectClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    id: 'work-grill-gates',
    category: 'Iron Grills',
    code: 'CAPABILITY // IGR-02',
    title: 'Architectural Iron Gates & Security Grills',
    subtitle: 'Illustrative Showcase — Iron Grill Works',
    description:
      'Custom-proportioned mild steel gates and protective window grills balancing structural rigidity with clean architectural lines.',
    image: ironGrillImg,
    imageAlt: 'Custom architectural iron grill and gate metalwork showcase',
    aspectClass: 'md:col-span-5 aspect-[16/11]',
  },
  {
    id: 'work-ss-railings',
    category: 'Stainless Steel',
    code: 'CAPABILITY // SSF-03',
    title: 'Brushed Stainless Steel Railings & Assemblies',
    subtitle: 'Illustrative Showcase — Stainless Steel Works',
    description:
      'Satin-finished stainless steel balustrades, handrails, and precision TIG-welded custom assemblies built for modern durability.',
    image: stainlessSteelImg,
    imageAlt: 'Stainless steel fabrication and tubular railing showcase',
    aspectClass: 'md:col-span-5 aspect-[16/11]',
  },
  {
    id: 'work-truss-roofing',
    category: 'Truss Structures',
    code: 'CAPABILITY // TRS-04',
    title: 'Industrial Steel Roof Truss Frameworks',
    subtitle: 'Illustrative Showcase — Truss Works',
    description:
      'Wide-span pitched steel trusses and braced structural framing built to deliver reliable overhead support across commercial and industrial bays.',
    image: steelTrussImg,
    imageAlt: 'Structural steel truss roof span showcase',
    aspectClass: 'md:col-span-7 aspect-[16/10]',
  },
  {
    id: 'work-truss-facility',
    category: 'Truss Structures',
    code: 'CAPABILITY // TRS-05',
    title: 'Multi-Bay Structural Steel Framing',
    subtitle: 'Illustrative Showcase — Truss Structures',
    description:
      'Coordinated primary girders, purlins, and gusset connections fabricated for dependable structural performance.',
    image: industryInfrastructureImg,
    imageAlt: 'Structural steel industrial facility framing showcase',
    aspectClass: 'md:col-span-6 aspect-[16/10]',
  },
  {
    id: 'work-welding-precision',
    category: 'Welding',
    code: 'CAPABILITY // WLD-06',
    title: 'Precision Metal Components & Custom Fixtures',
    subtitle: 'Illustrative Showcase — Welding & Custom Fabrication',
    description:
      'Bespoke fabricated brackets, frames, and calibrated steel elements crafted to project tolerances and functional needs.',
    image: aboutPrecisionImg,
    imageAlt: 'Precision machined and welded steel component showcase',
    aspectClass: 'md:col-span-6 aspect-[16/10]',
  },
]

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Understand',
    description:
      'Understanding customer requirements, functional needs, and project expectations.',
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'Planning the fabrication approach and selecting suitable materials and methods.',
  },
  {
    number: '03',
    title: 'Craft',
    description:
      'Executing the work with attention to detail, precision, and workmanship.',
  },
  {
    number: '04',
    title: 'Deliver',
    description:
      'Providing dependable fabrication solutions designed for practical use and durability.',
  },
]

export const WHY_EBI_PILLARS = [
  {
    code: '01',
    title: 'Quality Workmanship',
    description:
      'Clean welds, square alignment, and thorough finishing on every structural and architectural piece.',
  },
  {
    code: '02',
    title: 'Precision Fabrication',
    description:
      'Accurate measurement, cutting, and assembly practices tailored to exact site and drawing dimensions.',
  },
  {
    code: '03',
    title: 'Reliable Solutions',
    description:
      'Dependable metal structures built to perform consistently under everyday functional demands.',
  },
  {
    code: '04',
    title: 'Customer-Focused Approach',
    description:
      'Clear communication from initial requirement review through final delivery and installation readiness.',
  },
  {
    code: '05',
    title: 'Practical Engineering Expertise',
    description:
      'Hands-on fabrication knowledge applied to select the right steel profiles, joints, and methods.',
  },
  {
    code: '06',
    title: 'Durable Construction',
    description:
      'Solid material selection and structural integrity designed for long service life across Tamil Nadu conditions.',
  },
]
