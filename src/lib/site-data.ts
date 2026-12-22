// All website content. Defaults live here; the admin panel edits a copy kept in the
// visitor's browser (see site-store.tsx). Nothing here is verified company data beyond
// the business details the client supplied: categories, products, industries and
// testimonials are editable demo content.

export type Category = { id: string; name: string; description: string; image: string };
export type Product = {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  overview: string;
  applications: string[];
  image: string;
  published: boolean;
};
export type Industry = {
  id: string;
  name: string;
  description: string;
  image: string;
  categoryIds: string[];
};
export type GalleryItem = { id: string; title: string; category: string; image: string };
export type EnquiryStatus = "New" | "Contacted" | "Completed";
export const ENQUIRY_STATUSES: EnquiryStatus[] = ["New", "Contacted", "Completed"];
export type Enquiry = {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  interest: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
};
export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  published: boolean;
};
export type NavItem = { id: string; label: string; path: NavPath; visible: boolean };
export type NavPath = "/" | "/about" | "/products" | "/industries" | "/gallery" | "/contact";
export type Activity = { id: string; text: string; at: string };
export type ValueItem = { id: string; title: string; text: string };

export type SiteData = {
  version: number;
  company: {
    name: string;
    shortName: string;
    tagline: string;
    overview: string;
    description: string;
    logo: string;
    incorporated: string;
    status: string;
    activity: string;
  };
  contact: {
    phone: string;
    phoneDial: string;
    email: string;
    address: string;
    whatsapp: string;
    instagram: string;
    mapQuery: string;
  };
  hero: {
    label: string;
    title: string;
    description: string;
    image: string;
    primaryCta: string;
    secondaryCta: string;
    showLabel: boolean;
    showDescription: boolean;
    showButtons: boolean;
    showScrollHint: boolean;
    showFloatingShapes: boolean;
  };
  about: {
    heading: string;
    intro: string;
    overview: string;
    vision: string;
    mission: string;
    commitment: string;
    image: string;
    values: ValueItem[];
  };
  categories: Category[];
  products: Product[];
  industries: Industry[];
  gallery: GalleryItem[];
  enquiries: Enquiry[];
  testimonials: Testimonial[];
  nav: NavItem[];
  settings: {
    footerText: string;
    copyright: string;
    seoTitle: string;
    seoDescription: string;
    favicon: string;
    facebook: string;
    linkedin: string;
    showTestimonials: boolean;
  };
  activity: Activity[];
};

export const DATA_VERSION = 1;

/** Mandatory credit line. Not editable. */
export const FOOTER_CREDIT = "Designed and development by SOSynch Ai Tech";

export const GALLERY_CATEGORIES = [
  "Industrial Facilities",
  "Lubricant Products",
  "Oil Drums & Containers",
  "Petroleum Storage",
  "Machinery",
  "Warehouse & Distribution",
];

export const defaultData: SiteData = {
  version: DATA_VERSION,
  company: {
    name: "VITAL LUBRICANTS PVT LTD",
    shortName: "VITAL LUBRICANTS",
    tagline: "Lubricants, Petroleum, Fuel & Related Products Wholesale",
    overview:
      "VITAL LUBRICANTS PVT LTD is an Indian private limited company operating in the wholesale distribution sector, focusing on lubricants, fuel and related petroleum products.",
    description:
      "Based in Bhiwandi, Thane, Maharashtra, the company is focused on professional wholesale distribution of fuel, lubricants and related products, supporting business requirements through dependable supply solutions and a customer-focused approach.",
    logo: "",
    incorporated: "11 August 2026",
    status: "Active",
    activity: "Wholesale of solid, liquid and gaseous fuels and related products",
  },
  contact: {
    phone: "91759 55009",
    phoneDial: "+919175955009",
    email: "vitallubricants83@gmail.com",
    address:
      "H. No. 1123, Gala No. 10, Ground Floor, At Arjunali, Padgha, Bhiwandi, Thane, Maharashtra 421101, India",
    whatsapp: "919175955009",
    instagram: "",
    mapQuery: "Arjunali, Padgha, Bhiwandi, Thane, Maharashtra 421101, India",
  },
  hero: {
    label: "RELIABLE INDUSTRIAL & ENERGY SOLUTIONS",
    title: "Powering Industries Through Reliable Lubricant & Energy Supply Solutions",
    description:
      "VITAL LUBRICANTS PVT LTD is focused on professional wholesale distribution of fuel, lubricants and related products, supporting business requirements through dependable supply solutions.",
    image: "asset:hero",
    primaryCta: "Explore Our Products",
    secondaryCta: "Contact Our Team",
    showLabel: true,
    showDescription: true,
    showButtons: true,
    showScrollHint: true,
    showFloatingShapes: true,
  },
  about: {
    heading: "About Vital Lubricants",
    intro:
      "VITAL LUBRICANTS PVT LTD is a private limited company based in Bhiwandi, Maharashtra, working in the wholesale distribution of lubricants, fuel and related petroleum products.",
    overview:
      "The company's registered business activity is the wholesale of solid, liquid and gaseous fuels and related products. Our focus is on professional business operations, reliable product sourcing and distribution, and efficient wholesale supply for business customers.",
    vision:
      "To establish a trusted presence in the lubricant, petroleum and related products distribution sector.",
    mission:
      "To build dependable business relationships through professional wholesale supply operations and customer-focused service.",
    commitment:
      "We are committed to quality-conscious business practices, clear and responsive communication, and working towards long-term partnerships with every business we supply.",
    image: "asset:about",
    values: [
      {
        id: "v1",
        title: "Professionalism",
        text: "We aim to conduct every enquiry, discussion and order in a structured, business-like manner.",
      },
      {
        id: "v2",
        title: "Reliability",
        text: "Dependable sourcing and distribution is the foundation of a wholesale supply relationship.",
      },
      {
        id: "v3",
        title: "Quality Consciousness",
        text: "We pay attention to the products we source and the way they are handled and supplied.",
      },
      {
        id: "v4",
        title: "Customer Focus",
        text: "We listen to each customer's requirement first and shape the supply discussion around it.",
      },
      {
        id: "v5",
        title: "Transparency",
        text: "Clear communication on products, availability and coordination at every stage.",
      },
      {
        id: "v6",
        title: "Partnership",
        text: "We look beyond single orders and work towards long-term business relationships.",
      },
    ],
  },
  categories: [
    {
      id: "automotive",
      name: "Automotive Lubricants",
      description: "Lubricants for passenger, commercial and two-wheeler vehicle applications.",
      image: "asset:cat-automotive",
    },
    {
      id: "industrial",
      name: "Industrial Lubricants",
      description: "Oils for general plant, machinery and industrial maintenance requirements.",
      image: "asset:cat-industrial",
    },
    {
      id: "engine",
      name: "Engine Oils",
      description: "Engine oils for petrol and diesel engines across vehicle and equipment types.",
      image: "asset:cat-engine",
    },
    {
      id: "hydraulic",
      name: "Hydraulic Oils",
      description: "Fluids for hydraulic systems in industrial and mobile equipment.",
      image: "asset:cat-hydraulic",
    },
    {
      id: "gear",
      name: "Gear Oils",
      description: "Oils for gearboxes, transmissions and enclosed industrial gear drives.",
      image: "asset:cat-gear",
    },
    {
      id: "grease",
      name: "Greases & Specialty Lubricants",
      description: "Lubricating greases and specialty products for bearings and moving parts.",
      image: "asset:cat-grease",
    },
    {
      id: "fuel",
      name: "Fuel & Petroleum-Related Products",
      description: "Wholesale supply of fuel and related petroleum products for business use.",
      image: "asset:cat-fuel",
    },
    {
      id: "other",
      name: "Other Related Products",
      description: "Associated fluids, packs and related items supplied alongside core products.",
      image: "asset:cat-other",
    },
  ],
  products: [
    {
      id: "p1",
      name: "Passenger Vehicle Engine Oil",
      categoryId: "engine",
      description: "Sample listing for engine oil suited to passenger vehicle applications.",
      overview:
        "A sample catalogue entry representing engine oils for cars and light vehicles. Grades, pack sizes and availability are to be confirmed with our team for your requirement.",
      applications: ["Passenger cars", "Light commercial vehicles", "Service workshops"],
      image: "asset:cat-engine",
      published: true,
    },
    {
      id: "p2",
      name: "Commercial Vehicle Engine Oil",
      categoryId: "engine",
      description: "Sample listing for engine oil suited to trucks, buses and fleet vehicles.",
      overview:
        "A sample catalogue entry representing engine oils for commercial and heavy-duty vehicles, typically supplied in bulk packs and drums for fleet and workshop use.",
      applications: ["Trucks and buses", "Fleet operators", "Transport workshops"],
      image: "asset:gal-drums",
      published: true,
    },
    {
      id: "p3",
      name: "Multi-Purpose Automotive Lubricant",
      categoryId: "automotive",
      description: "Sample listing for general automotive lubricants in retail and trade packs.",
      overview:
        "A sample catalogue entry representing a range of automotive lubricants for dealers, workshops and trade buyers.",
      applications: ["Automotive dealers", "Garages and workshops", "Spare parts traders"],
      image: "asset:cat-automotive",
      published: true,
    },
    {
      id: "p4",
      name: "Industrial Machine Oil",
      categoryId: "industrial",
      description: "Sample listing for general-purpose oil used in industrial machinery.",
      overview:
        "A sample catalogue entry representing oils used for the lubrication of general industrial machines and plant equipment.",
      applications: ["Manufacturing units", "Plant maintenance", "General machinery"],
      image: "asset:cat-industrial",
      published: true,
    },
    {
      id: "p5",
      name: "General Purpose Hydraulic Oil",
      categoryId: "hydraulic",
      description: "Sample listing for hydraulic oil used in industrial and mobile hydraulics.",
      overview:
        "A sample catalogue entry representing hydraulic fluids for presses, lifts, loaders and other hydraulic systems.",
      applications: ["Hydraulic presses", "Construction equipment", "Material handling"],
      image: "asset:cat-hydraulic",
      published: true,
    },
    {
      id: "p6",
      name: "Industrial Gear Oil",
      categoryId: "gear",
      description: "Sample listing for gear oil used in gearboxes and enclosed gear drives.",
      overview:
        "A sample catalogue entry representing gear oils for automotive transmissions and industrial gear units.",
      applications: ["Industrial gearboxes", "Vehicle transmissions", "Conveyor drives"],
      image: "asset:cat-gear",
      published: true,
    },
    {
      id: "p7",
      name: "Multi-Purpose Grease",
      categoryId: "grease",
      description: "Sample listing for lubricating grease for bearings and general use.",
      overview:
        "A sample catalogue entry representing multi-purpose greases for automotive and industrial lubrication points.",
      applications: ["Wheel and machine bearings", "Chassis points", "General maintenance"],
      image: "asset:cat-grease",
      published: true,
    },
    {
      id: "p8",
      name: "Wholesale Fuel Supply",
      categoryId: "fuel",
      description: "Sample listing for wholesale supply of fuel and petroleum-related products.",
      overview:
        "A sample catalogue entry representing wholesale fuel and related petroleum products for business customers. Product scope and supply terms are to be discussed with our team.",
      applications: ["Commercial operations", "Industrial users", "Transport businesses"],
      image: "asset:cat-fuel",
      published: true,
    },
    {
      id: "p9",
      name: "Lubricant Pails & Bulk Packs",
      categoryId: "other",
      description: "Sample listing for lubricants supplied in pails, buckets and bulk packs.",
      overview:
        "A sample catalogue entry representing bulk pack options for workshops, factories and trade buyers.",
      applications: ["Workshops", "Factories", "Trade and resale"],
      image: "asset:gal-pails",
      published: true,
    },
    {
      id: "p10",
      name: "Machinery Maintenance Oil",
      categoryId: "industrial",
      description: "Sample listing for oils used in routine machine maintenance.",
      overview:
        "A sample catalogue entry representing oils used for day-to-day lubrication during machinery maintenance.",
      applications: ["Maintenance teams", "Engineering workshops", "Production lines"],
      image: "asset:gal-machinery",
      published: true,
    },
    {
      id: "p11",
      name: "Related Fluids & Accessories",
      categoryId: "other",
      description: "Sample listing for associated fluids and related supply items.",
      overview:
        "A sample catalogue entry representing related products that may be supplied alongside lubricants and fuel.",
      applications: ["Workshops", "Industrial stores", "General trade"],
      image: "asset:cat-other",
      published: true,
    },
  ],
  industries: [
    {
      id: "i1",
      name: "Automotive Industry",
      description:
        "Workshops, dealers and service centres typically require engine oils, gear oils and greases for routine vehicle servicing.",
      image: "asset:ind-automotive",
      categoryIds: ["automotive", "engine", "gear", "grease"],
    },
    {
      id: "i2",
      name: "Manufacturing Industry",
      description:
        "Production plants rely on steady lubricant supply to keep machines, conveyors and tooling running.",
      image: "asset:ind-manufacturing",
      categoryIds: ["industrial", "hydraulic", "gear"],
    },
    {
      id: "i3",
      name: "Heavy Machinery",
      description:
        "Earth-moving and construction equipment uses hydraulic oils, engine oils and greases under demanding conditions.",
      image: "asset:ind-heavy",
      categoryIds: ["hydraulic", "engine", "grease"],
    },
    {
      id: "i4",
      name: "Engineering",
      description:
        "Engineering and fabrication workshops use industrial oils and specialty lubricants for machine tools and equipment.",
      image: "asset:ind-engineering",
      categoryIds: ["industrial", "grease", "other"],
    },
    {
      id: "i5",
      name: "Transportation",
      description:
        "Fleet and logistics operators need dependable supply of engine oils, gear oils and fuel-related products.",
      image: "asset:ind-transport",
      categoryIds: ["engine", "gear", "fuel"],
    },
    {
      id: "i6",
      name: "Industrial Operations",
      description:
        "Plants and commercial facilities use a mix of lubricants and petroleum products across pumps, compressors and utilities.",
      image: "asset:ind-operations",
      categoryIds: ["industrial", "hydraulic", "fuel"],
    },
  ],
  gallery: [
    { id: "g1", title: "Oil drums ready for dispatch", category: "Oil Drums & Containers", image: "asset:gal-drums" },
    { id: "g2", title: "Lubricant pails on racking", category: "Lubricant Products", image: "asset:gal-pails" },
    { id: "g3", title: "Petroleum storage tanks", category: "Petroleum Storage", image: "asset:gal-storage" },
    { id: "g4", title: "Machinery lubrication", category: "Machinery", image: "asset:gal-machinery" },
    { id: "g5", title: "Distribution pipelines", category: "Industrial Facilities", image: "asset:gal-pipeline" },
    { id: "g6", title: "Warehouse handling", category: "Warehouse & Distribution", image: "asset:gal-forklift" },
    { id: "g7", title: "Loading dock operations", category: "Warehouse & Distribution", image: "asset:gal-dock" },
    { id: "g8", title: "Automotive lubricant packs", category: "Lubricant Products", image: "asset:cat-automotive" },
    { id: "g9", title: "Storage terminal at dusk", category: "Petroleum Storage", image: "asset:hero" },
    { id: "g10", title: "Precision gear lubrication", category: "Machinery", image: "asset:cat-gear" },
    { id: "g11", title: "Plant pipework and pumps", category: "Industrial Facilities", image: "asset:ind-operations" },
    { id: "g12", title: "Assorted containers", category: "Oil Drums & Containers", image: "asset:cat-other" },
  ],
  enquiries: [
    {
      id: "e-sample-1",
      name: "Sample Enquiry – Workshop Owner",
      company: "Demo Auto Garage",
      phone: "9000000001",
      email: "sample1@example.com",
      interest: "Engine Oils",
      subject: "Bulk engine oil requirement",
      message: "This is a sample enquiry included with the demo. Delete it once real enquiries arrive.",
      status: "New",
      createdAt: "2026-12-20T09:30:00.000Z",
    },
    {
      id: "e-sample-2",
      name: "Sample Enquiry – Plant Manager",
      company: "Demo Engineering Works",
      phone: "9000000002",
      email: "sample2@example.com",
      interest: "Hydraulic Oils",
      subject: "Hydraulic oil for presses",
      message: "This is a sample enquiry included with the demo.",
      status: "Contacted",
      createdAt: "2026-12-18T11:10:00.000Z",
    },
    {
      id: "e-sample-3",
      name: "Sample Enquiry – Fleet Operator",
      company: "Demo Transport Co.",
      phone: "9000000003",
      email: "sample3@example.com",
      interest: "Fuel & Petroleum-Related Products",
      subject: "Monthly supply discussion",
      message: "This is a sample enquiry included with the demo.",
      status: "Completed",
      createdAt: "2026-12-15T15:45:00.000Z",
    },
  ],
  testimonials: [
    {
      id: "t1",
      name: "Sample Customer",
      role: "Workshop Owner (sample)",
      quote: "Sample testimonial text. Replace this with a genuine customer comment once available.",
      published: true,
    },
    {
      id: "t2",
      name: "Sample Customer",
      role: "Purchase Manager (sample)",
      quote: "Sample testimonial text showing how a customer comment will appear on the website.",
      published: true,
    },
    {
      id: "t3",
      name: "Sample Customer",
      role: "Fleet Operator (sample)",
      quote: "Sample testimonial text. Manage, publish or hide these from the admin panel.",
      published: false,
    },
  ],
  nav: [
    { id: "n1", label: "Home", path: "/", visible: true },
    { id: "n2", label: "About Us", path: "/about", visible: true },
    { id: "n3", label: "Products", path: "/products", visible: true },
    { id: "n4", label: "Industries", path: "/industries", visible: true },
    { id: "n5", label: "Gallery", path: "/gallery", visible: true },
    { id: "n6", label: "Contact Us", path: "/contact", visible: true },
  ],
  settings: {
    footerText:
      "Wholesale distribution of lubricants, fuel and related petroleum products from Bhiwandi, Maharashtra.",
    copyright: "© 2026 VITAL LUBRICANTS PVT LTD. All Rights Reserved.",
    seoTitle: "VITAL LUBRICANTS PVT LTD | Lubricants Supplier in Bhiwandi, Maharashtra",
    seoDescription:
      "Wholesale lubricants and petroleum products supplier in Bhiwandi, Thane. Industrial lubricant supply, wholesale fuel products and petroleum-related products in Maharashtra.",
    favicon: "",
    facebook: "",
    linkedin: "",
    showTestimonials: true,
  },
  activity: [
    { id: "a1", text: "Demo website content loaded", at: "2026-12-22T08:00:00.000Z" },
    { id: "a2", text: "Sample products and categories added", at: "2026-12-22T08:00:00.000Z" },
    { id: "a3", text: "Sample enquiries added for demonstration", at: "2026-12-22T08:00:00.000Z" },
  ],
};

export function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

/** Fills any section missing from saved data with the defaults, so older saves keep working. */
export function mergeWithDefaults(saved: unknown): SiteData {
  if (!saved || typeof saved !== "object") return defaultData;
  const s = saved as Partial<SiteData>;
  if (s.version !== DATA_VERSION) return defaultData;
  const arr = <T,>(value: unknown, fallback: T[]): T[] => (Array.isArray(value) ? (value as T[]) : fallback);
  return {
    version: DATA_VERSION,
    company: { ...defaultData.company, ...s.company },
    contact: { ...defaultData.contact, ...s.contact },
    hero: { ...defaultData.hero, ...s.hero },
    about: {
      ...defaultData.about,
      ...s.about,
      values: arr(s.about?.values, defaultData.about.values),
    },
    categories: arr(s.categories, defaultData.categories),
    products: arr(s.products, defaultData.products),
    industries: arr(s.industries, defaultData.industries),
    gallery: arr(s.gallery, defaultData.gallery),
    enquiries: arr(s.enquiries, defaultData.enquiries),
    testimonials: arr(s.testimonials, defaultData.testimonials),
    nav: arr(s.nav, defaultData.nav),
    settings: { ...defaultData.settings, ...s.settings },
    activity: arr(s.activity, defaultData.activity),
  };
}
