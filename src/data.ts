export const settings = {
  company: "AB Logistics",
  location: "Harare, Zimbabwe",
  phone: "",
  whatsapp: "",
  email: "",
  streetAddress: "",
  businessHours: "",
  social: [] as { label: string; url: string }[],
  // Public HTTPS endpoints only. Never put secrets in this file.
  quoteEndpoint: "",
  contactEndpoint: "",
  trackingEndpoint: "",
};
export const countries = [
  "Zimbabwe",
  "South Africa",
  "Botswana",
  "Zambia",
  "Mozambique",
  "Malawi",
  "Namibia",
  "Angola",
  "Democratic Republic of Congo",
  "Tanzania",
  "Eswatini",
  "Lesotho",
];
export const destinations = countries.map((name) => ({
  name,
  visible: true,
  active: name === "Zimbabwe",
  cities: name === "Zimbabwe" ? ["Harare"] : [],
  confirmed: name === "Zimbabwe",
}));
export const services = [
  {
    slug: "regional-freight",
    title: "Regional freight transportation",
    short: "Connecting your business to regional markets.",
    description:
      "Coordinate the movement of commercial goods from Zimbabwe to SADC destinations, with each route assessed and confirmed before booking.",
    cargo:
      "Packaged goods, business stock and suitable commercial consignments.",
    image: "hero",
    category: "Regional",
  },
  {
    slug: "cross-border",
    title: "Cross-border transportation",
    short: "A coordinated approach to moving beyond borders.",
    description:
      "Discuss cross-border cargo movements with a team that reviews the route, vehicle suitability and applicable customs and transport requirements.",
    cargo:
      "General commercial freight with the required shipping and customs documents.",
    image: "cargo",
    category: "Regional",
  },
  {
    slug: "general-cargo",
    title: "General cargo transportation",
    short: "Dependable movement for your everyday freight.",
    description:
      "Transport packaged goods, equipment and commercial stock with arrangements tailored to your collection, delivery and handling requirements.",
    cargo: "Cartons, pallets, packaged stock and suitable equipment.",
    image: "warehouse",
    category: "Commercial",
  },
  {
    slug: "industrial-commercial",
    title: "Industrial & commercial transport",
    short: "Keeping supply chains and operations moving.",
    description:
      "Flexible freight arrangements for manufacturers, wholesalers, factories and distributors. Share consignment details so the team can assess a suitable transport solution.",
    cargo: "Manufactured goods, industrial supplies and commercial inventory.",
    image: "freight",
    category: "Commercial",
  },
  {
    slug: "agricultural",
    title: "Agricultural cargo transportation",
    short: "From agricultural operations to the wider market.",
    description:
      "Plan the transport of suitable agricultural products and farm inputs. Packaging, handling and vehicle requirements are assessed for every consignment.",
    cargo:
      "Grains, packaged fertilisers, farm supplies and suitable agricultural products.",
    image: "road",
    category: "Sector-specific",
  },
  {
    slug: "mining-construction",
    title: "Mining & construction transport",
    short: "Transport support for demanding industries.",
    description:
      "Discuss the movement of mining supplies, building materials and equipment, subject to vehicle capacity, dimensions and applicable transport requirements.",
    cargo: "Building materials, mining supplies and suitable machinery.",
    image: "cargo",
    category: "Sector-specific",
  },
  {
    slug: "bulk-cargo",
    title: "Bulk cargo transportation",
    short: "Practical transport for larger consignments.",
    description:
      "Suitable bulk goods are assessed against available vehicle equipment, cargo characteristics and loading arrangements before a quotation is issued.",
    cargo:
      "Suitable bulk commercial and agricultural goods, subject to assessment.",
    image: "freight",
    category: "Commercial",
  },
  {
    slug: "dedicated-fleet",
    title: "Dedicated fleet services",
    short: "Transport arrangements that work with your business.",
    description:
      "Explore dedicated transport arrangements for recurring or high-volume commercial requirements. Availability and vehicle allocation are confirmed by the team.",
    cargo: "Regular business consignments and recurring commercial loads.",
    image: "hero",
    category: "Commercial",
  },
];
export const industries = [
  "Agriculture & farming",
  "Mining",
  "Manufacturing",
  "Construction",
  "Retail & wholesale",
  "FMCG distribution",
  "Industrial supplies",
  "Commercial businesses",
  "Warehousing & distribution",
];
export const fleetCategories = [
  "Heavy commercial trucks",
  "Truck & trailer combinations",
  "Flatbed trucks",
  "Curtain-side trucks",
  "Tipper trucks",
  "Box trucks",
  "Lowbed trailers",
];
export const fleet: {
  id: string;
  category: string;
  name: string;
  image: string;
  description: string;
  cargo: string;
  capacity?: string;
  trailer?: string;
  available: boolean;
}[] = [];
export const faqs = [
  [
    "Where is AB Logistics based?",
    "Our operating base is Harare, Zimbabwe. A confirmed street address and business hours will be added when supplied.",
  ],
  [
    "Which countries does AB Logistics service?",
    "We handle enquiries for Zimbabwe and the SADC region. Specific regional routes and destination cities must be confirmed by our team before booking.",
  ],
  [
    "Do you offer cross-border transportation?",
    "Cross-border transport enquiries are assessed against route availability, vehicle suitability and applicable customs and transport requirements.",
  ],
  [
    "What types of goods can you transport?",
    "We discuss general, commercial, industrial and suitable agricultural cargo. Share the weight, dimensions, packaging and any special handling needs so we can assess suitability.",
  ],
  [
    "Can I request transport for a large commercial consignment?",
    "Yes. Provide cargo weights, dimensions and loading requirements. Vehicle capacity and availability must be confirmed before a booking is accepted.",
  ],
  [
    "How do I obtain a transport quotation?",
    "Complete the transport quotation form. If online submission is unavailable, download your enquiry and use the company’s verified contact details once published. A quotation is issued only after assessment.",
  ],
  [
    "What information is required for a quote?",
    "Your contact details, collection and delivery locations, preferred dates, cargo description, estimated weight and any handling or documentation requirements.",
  ],
  [
    "Can I arrange regular transport for my business?",
    "Recurring transport requirements can be discussed with our team. Tell us the frequency, route, cargo volume and preferred vehicle arrangement.",
  ],
  [
    "How are cross-border requirements handled?",
    "The team reviews the route and documentation needs with you. Customers must provide accurate cargo information and applicable customs documents; border clearance times are not guaranteed.",
  ],
  [
    "How can I contact AB Logistics?",
    "Use the contact page for our verified channels when available. Contact details are currently awaiting confirmation.",
  ],
];

export const testimonials: {
  name: string;
  company: string;
  industry: string;
  feedback: string;
}[] = []; // Add only approved, genuine customer feedback.
