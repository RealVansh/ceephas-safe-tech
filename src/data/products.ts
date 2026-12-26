export type ProductVariant = {
  thickness: string;
  lining: "Unlined" | "Flock lined";
  brandName?: string;
  electrostaticDissipative?: boolean;
};

export type ProductTechnicalData = {
  dimensions: { size: string; length: string; palmWidth: string }[];
  chemicalResistance: {
    chemical: string;
    breakthroughTime: string;
    performanceLevel: string;
  }[];
  chemicalStandard: string;
  chemicalClassification: string;
  mechanicalPerformance: { property: string; result: string }[];
  mechanicalStandard: string;
  qualitySpecification: string;
};

export type Product = {
  slug: string;
  code: string;
  name: string;
  category: 'chemical-protection' | 'cut-resistant' | 'anti-static' | 'oil-grip' | 'general-purpose';
  accentColor: string; // for placeholder
  thickness?: string;
  weight?: string;
  material: string;
  sizes: string[];
  packaging?: string;
  specifications?: { label: string; value: string }[];
  technicalData?: ProductTechnicalData;
  features: string[];
  certifications: string[];
  markings?: string;
  application: string;
  cutLevel?: string;
  images: string[]; // first image = main (card + detail hero), rest = gallery
  imageIsIllustrative?: boolean;
  variants?: ProductVariant[];
  lengthLabel?: string; // e.g. "13 Inch", "18 Inch"
  tagline?: string; // premium positioning copy
  isHighlighted?: boolean; // hero product badge
  badge?: string; // e.g. "Specialized Long Cuff"
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
};

export const products: Product[] = [
  {
    slug: "chem-13",
    code: "CHEM-13",
    name: "13 Inch Nitrile Chemical Resistant Gloves",
    category: "chemical-protection",
    accentColor: "#2D8653",
    lengthLabel: "13 Inch",
    isHighlighted: true,
    seoTitle: "13 Inch Nitrile Flock Lined Chemical Resistant Gloves Manufacturer India",
    seoDescription:
      "Cephas manufactures 13 inch nitrile chemical resistant gloves in flock lined and unlined options, including 11, 13, 15 and 18 mil variants for industrial chemical handling.",
    seoKeywords: [
      "13 inch nitrile flock lined gloves",
      "13 inch nitrile gloves manufacturer India",
      "nitrile flock lined gloves",
      "chemical resistant nitrile gloves 13 inch",
      "Golden Hands nitrile gloves",
    ],
    material: "Premium Acrylonitrile Butadiene Rubber",
    sizes: ["S/7", "M/8", "L/9", "XL/10", "XXL/11"],
    features: [
      "Upgraded EN 388 Cut Resistance (Level 1)",
      "Certified for Ammonium Hydroxide (O) and Hydrogen Peroxide (P)",
      "Fully automated dipping line manufacturing",
      "Resistant to a wide variety of chemicals and solvents",
      "Superior puncture and abrasion protection over rubber or neoprene",
      "Chlorinated to reduce odour",
      "Diamond textured pattern on the palm",
      "Customizable to customer requirements",
      "Available in flock lined and unlined options"
    ],
    certifications: ["CAT III", "EN 388:2016", "EN ISO 374-1:2016 Type A", "EN ISO 374-5:2016"],
    markings: "AJKLMNT - OP",
    application: "Chemical handling, laboratory, industrial, virus protection, bio waste handling, housekeeping, paint workshops, food processing, aircraft maintenance",
    images: [
      "/assets/products/chem-glove-1.png",
      "/assets/products/chem-glove-2.png"
    ],
    variants: [
      { thickness: "11 mil", lining: "Unlined" },
      { thickness: "11 mil", lining: "Flock lined" },
      { thickness: "13 mil", lining: "Flock lined", brandName: "Golden Hands" },
      { thickness: "15 mil", lining: "Flock lined", brandName: "Cephas / Breg Pro" },
      { thickness: "18 mil", lining: "Flock lined", brandName: "Chempro Safe" },
    ],
  },
  {
    slug: "chem-13-esd",
    code: "CHEM-13-ESD",
    name: "13 Inch ESD Nitrile Flock-Lined Gloves",
    category: "chemical-protection",
    accentColor: "#12664A",
    lengthLabel: "13 Inch",
    badge: "ESD",
    tagline:
      "Green electrostatic dissipative nitrile gloves for chemical handling and ESD-sensitive work.",
    seoTitle: "13 Inch Green ESD Nitrile Flock-Lined Gloves",
    seoDescription:
      "Green 13-inch electrostatic dissipative nitrile flock-lined gloves in 15 mil and 18 mil configurations.",
    seoKeywords: [
      "13 inch ESD nitrile gloves",
      "green ESD gloves",
      "ESD nitrile flock lined gloves",
      "CNF 15 ESD",
      "CNF 18 ESD",
    ],
    material: "Nitrile rubber",
    sizes: ["7", "8", "9", "10", "11"],
    packaging: "1 × 12 × 12 pairs",
    specifications: [
      { label: "Color", value: "Green" },
      { label: "Surface finish", value: "Washed" },
      { label: "Cuff", value: "Straight" },
      { label: "PPE category", value: "III" },
      {
        label: "Product codes",
        value: "CNF 15 (15 mil) · CNF 18 (18 mil)",
      },
      { label: "PPE regulation", value: "EU 2016/425" },
      { label: "Quality system", value: "ISO 9001:2015" },
      {
        label: "Food contact",
        value:
          "TDS states formulation ingredients comply with FDA/EU requirements for repeated food contact",
      },
      {
        label: "Glove markings",
        value: "AJKLMNOPT · VIRUS · 4101X · EN 16350",
      },
    ],
    features: [
      "Electrostatic dissipative (ESD) nitrile rubber glove",
      "Flock lined for comfort and easier donning and doffing",
      "Washed, reusable, with good grip, dexterity, and fingertip precision",
      "Good solvent resistance",
      "Reduced risk of allergic reactions",
      "Free of extractable proteins and silicone",
    ],
    certifications: [
      "CAT III",
      "EN ISO 21420:2020",
      "EN 388:2016+A1:2018",
      "EN ISO 374-5:2016",
      "EN ISO 374-1:2016+A1:2018 Type A",
      "BS EN 1149-5:2018",
      "EN 16350",
      "21 CFR 177.2600",
    ],
    application:
      "Chemical, solvent, and petroleum hydrocarbon handling; chemical processing, oil refining, and chemical transport; aerospace and automotive workshops; electronic assembly, semiconductor and PCB manufacturing; and handling ESD-sensitive electrical and electronic components.",
    images: [
      "/assets/products/chem-13-esd/main-1024x682.png",
      "/assets/products/chem-13-esd/detail-1024x682.png",
    ],
    imageIsIllustrative: true,
    technicalData: {
      dimensions: [
        { size: "7", length: "330 mm ±10 mm", palmWidth: "95 mm ±3 mm" },
        { size: "8", length: "330 mm ±10 mm", palmWidth: "105 mm ±3 mm" },
        { size: "9", length: "330 mm ±10 mm", palmWidth: "115 mm ±3 mm" },
        { size: "10", length: "330 mm ±10 mm", palmWidth: "125 mm ±3 mm" },
        { size: "11", length: "330 mm ±10 mm", palmWidth: "133 mm ±3 mm" },
      ],
      chemicalStandard: "BS EN ISO 374-1:2016+A1:2018",
      chemicalClassification: "Type A",
      chemicalResistance: [
        { chemical: "Methanol (A)", breakthroughTime: "39 minutes", performanceLevel: "2" },
        { chemical: "n-Heptane (J)", breakthroughTime: ">480 minutes", performanceLevel: "6" },
        {
          chemical: "Sodium hydroxide 40% (K)",
          breakthroughTime: ">480 minutes",
          performanceLevel: "6",
        },
        {
          chemical: "Sulphuric acid 96% (L)",
          breakthroughTime: "48 minutes",
          performanceLevel: "2",
        },
        { chemical: "Nitric acid 65% (M)", breakthroughTime: "24 minutes", performanceLevel: "1" },
        { chemical: "Acetic acid 99% (N)", breakthroughTime: "34 minutes", performanceLevel: "2" },
        {
          chemical: "Formaldehyde 37% (T)",
          breakthroughTime: ">480 minutes",
          performanceLevel: "6",
        },
        {
          chemical: "Ammonium hydroxide 25% (O)",
          breakthroughTime: "91 minutes",
          performanceLevel: "3",
        },
        {
          chemical: "Hydrogen peroxide 30% (P)",
          breakthroughTime: ">480 minutes",
          performanceLevel: "6",
        },
      ],
      mechanicalStandard: "EN 388:2016",
      mechanicalPerformance: [
        { property: "Abrasion resistance", result: "Level 4" },
        { property: "Cut resistance", result: "Level 1" },
        { property: "Tear resistance", result: "Level 0" },
        { property: "Puncture resistance", result: "Level 1" },
        { property: "TDM cut resistance", result: "Not tested" },
      ],
      qualitySpecification: "AQL 0.65 (EN ISO 374-2:2019, Annex A)",
    },
    variants: [
      {
        thickness: "15 mil",
        lining: "Flock lined",
        brandName: "Cephas / Breg Pro",
        electrostaticDissipative: true,
      },
      {
        thickness: "18 mil",
        lining: "Flock lined",
        brandName: "Chempro Safe",
        electrostaticDissipative: true,
      },
    ],
  },
  {
    slug: "chem-15",
    code: "CHEM-15",
    name: "15 Inch Nitrile Chemical Resistant Gloves",
    category: "chemical-protection",
    accentColor: "#2D8653",
    lengthLabel: "15 Inch",
    seoTitle: "15 Inch Nitrile Chemical Resistant Gloves Manufacturer India",
    seoDescription:
      "Cephas manufactures 15 inch nitrile chemical resistant gloves with unlined and flock lined configurations from 11 to 18 mil for industrial splash protection.",
    seoKeywords: [
      "15 inch nitrile gloves",
      "15 inch chemical resistant gloves",
      "nitrile flock lined gloves manufacturer",
      "industrial nitrile gloves India",
    ],
    material: "Premium Acrylonitrile Butadiene Rubber",
    sizes: ["S/7", "M/8", "L/9", "XL/10", "XXL/11"],
    features: [
      "Mid-length cuff for extended wrist and lower forearm protection",
      "Fully automated dipping line manufacturing",
      "Resistant to a wide variety of chemicals and solvents",
      "Superior puncture and abrasion protection",
      "Chlorinated to reduce odour",
      "Diamond textured pattern on the palm",
      "Customizable to customer requirements"
    ],
    certifications: ["CAT III", "EN 388:2016", "EN ISO 374-1:2016 Type A", "EN ISO 374-5:2016"],
    markings: "AJKLMNT - OP",
    application: "Chemical handling, laboratory, industrial cleaning, petroleum handling, food processing",
    images: [
      "/assets/products/chem-glove-1.png",
      "/assets/products/chem-glove-2.png"
    ],
    variants: [
      { thickness: "11 mil", lining: "Unlined" },
      { thickness: "13 mil", lining: "Flock lined" },
      { thickness: "15 mil", lining: "Flock lined" },
      { thickness: "18 mil", lining: "Flock lined" },
    ],
  },
  {
    slug: "chem-18",
    code: "CHEM-18",
    name: "18 Inch Long Cuff Nitrile Chemical Resistant Gloves",
    category: "chemical-protection",
    accentColor: "#2D8653",
    lengthLabel: "18 Inch",
    badge: "Specialized Long Cuff",
    tagline: "Manufactured by a select group of specialist producers globally, Cephas offers long-cuff nitrile gloves for demanding chemical handling applications.",
    seoTitle: "18 Inch Long Cuff Nitrile Chemical Resistant Gloves Manufacturer India",
    seoDescription:
      "Cephas manufactures 18 inch long cuff nitrile chemical resistant gloves in 15 and 22 mil unlined variants for extended forearm protection in demanding chemical handling.",
    seoKeywords: [
      "18 inch nitrile gloves",
      "18 inch long cuff nitrile gloves",
      "long cuff chemical resistant gloves",
      "22 mil nitrile gloves",
      "nitrile chemical gloves manufacturer India",
    ],
    material: "100% Premium Grade Nitrile Rubber",
    sizes: ["S/7", "M/8", "L/9", "XL/10", "XXL/11"],
    features: [
      "100% premium grade nitrile rubber from state-of-art dipping systems",
      "Extended 18\" cuff for full forearm protection",
      "Raised diamond-pattern palm for sustained grip in wet and oily environments",
      "Superior snag, puncture and abrasion protection",
      "Resistant to hydrocarbons, petroleum derivatives, acids, ketones, alkalis, vegetable oils",
      "Chlorinated to reduce odour",
      "Customized solutions available based on volume"
    ],
    certifications: ["CAT III", "EN 388:2016", "EN ISO 374-1:2016 Type A", "EN ISO 374-5:2016"],
    markings: "AJRLMNT - OP",
    application: "Chemical, petroleum, cleaning industries, heavy-duty industrial chemical handling",
    images: [
      "/assets/products/cnf-22/main.png",
      "/assets/products/cnf-22/IMG_0239.png"
    ],
    variants: [
      { thickness: "15 mil", lining: "Unlined" },
      { thickness: "22 mil", lining: "Unlined", brandName: "OEM" },
    ],
  },
  {
    slug: "cst-lf-w",
    code: "CST/LF/W",
    name: "CST Lint Free — Elastic Cuff",
    category: "general-purpose",
    accentColor: "#E0E0E0",
    material: "Synthetic Polyester Liner",
    sizes: ["8", "9"],
    packaging: "12 Pairs/Poly · 600 Pairs/Bag",
    features: [
      "Lint-Free: Prevents fiber shedding on components",
      "Precision Fit: Excellent grip for handling small parts",
      "Elastic Cuff: Ensures a secure, snug fit"
    ],
    certifications: ["EN 388"],
    application: "Assembly, General Purpose Handling",
    images: [
      "/assets/products/cst-lf-w/main.png",
      "/assets/products/cst-lf-w/DSC01276.png",
      "/assets/products/cst-lf-w/DSC01277.png",
    ]
  },
  {
    slug: "cst-pu-w",
    code: "CST/PU-W",
    name: "CST PU White — General Purpose Coated",
    category: "general-purpose",
    accentColor: "#F5F5F5",
    material: "Synthetic Polyester with PU coating",
    sizes: ["7", "8", "9"],
    packaging: "12 Pairs/Poly",
    features: [
      "Cut Level 1: Basic protection for light tasks",
      "PU Coating: Superior grip for handling small components",
      "Elastic Cuff: Ensures a secure, snug fit"
    ],
    certifications: ["EN 388"],
    markings: "4131",
    application: "Electronics assembly, small parts handling, quality control, and light manufacturing tasks",
    images: [
      "/assets/products/cst-pu-w/main.png",
      "/assets/products/cst-pu-w/DSC01304.png",
      "/assets/products/cst-pu-w/DSC01305.png",
    ]
  },
  {
    slug: "cst-pu-g",
    code: "CST/PU-G",
    name: "CST PU Grey — Breathable Reusable",
    category: "general-purpose",
    accentColor: "#9E9E9E",
    material: "Synthetic Polyester with PU coating",
    sizes: ["7", "8", "9"],
    packaging: "12 Pairs/Poly",
    features: [
      "Breathable: Fine GSM liner for high breathability and long wear",
      "Lint-Free: Comfortable design that prevents fiber shedding",
      "Reusable: Washable for extended product life.",
      "Elastic Cuff: Ensures a secure, snug fit"
    ],
    certifications: ["EN 388"],
    markings: "4131",
    application: "Electronics assembly, small parts handling, quality control, and light manufacturing tasks",
    images: [
      "/assets/products/cst-pu-g/main.png",
      "/assets/products/cst-pu-g/DSC01322.png",
    ]
  },
  {
    slug: "cst-pu-b",
    code: "CST/PU-B",
    name: "CST PU Black — General Purpose Coated",
    category: "general-purpose",
    accentColor: "#2A2A2A",
    material: "Synthetic Polyester with PU coating",
    sizes: ["7", "8", "9"],
    packaging: "12 Pairs/Poly",
    features: [
      "Cut Level 1: Basic protection for light tasks",
      "PU Coating: Superior grip for handling small components",
      "Dirt Hiding: Black color conceals dirt and grime for longer wear",
      "Elastic Cuff: Ensures a secure, snug fit"
    ],
    certifications: ["EN 388"],
    markings: "4131",
    application: "General industrial assembly, automotive maintenance, and dirty-environment component handling",
    images: [
      "/assets/products/cst-pu-b/main.png",
      "/assets/products/cst-pu-b/DSC01163.png",
      "/assets/products/cst-pu-b/DSC01164.png"
    ]
  },
  {
    slug: "cst-fnc",
    code: "CST/FNC",
    name: "CST FNC — Flat Smooth Nitrile Oil Grip",
    category: "oil-grip",
    accentColor: "#757575",
    material: "Synthetic Polyester liner with Grey Flat Smooth Nitrile coating",
    sizes: ["8", "9"],
    packaging: "12 Pairs/Poly · 600 Pairs/Bag",
    features: [
      "Nitrile Coating: Excellent grip and protection in oily applications",
      "13 GG Polyester: Precision handling for small components",
      "Elastic Cuff: Ensures a secure, snug fit"
    ],
    certifications: ["EN 388"],
    markings: "3121",
    application: "Engine assembly, oily parts handling, automotive manufacturing, and general painting areas",
    images: [
      "/assets/products/cst-fnc/main.png",
      "/assets/products/cst-fnc/DSC01001.png"
    ]
  },
  {
    slug: "cst-tesd",
    code: "CST/TESD",
    name: "CST TESD — Anti-Static Finger Tip PU",
    category: "anti-static",
    accentColor: "#B0BEC5",
    material: "Synthetic liner with Carbon Fiber",
    sizes: ["7", "8", "9"],
    packaging: "12 Pairs/Poly · 600 Pairs/Gunny Bag",
    features: [
      "Anti-Static: Carbon fiber integration prevents electrostatic discharge damage",
      "Fingertip PU Coating: Delivers optimal grip and precision control",
      "13 GG Knit: High dexterity for handling small parts",
      "Elastic Cuff: Ensures a secure, snug fit"
    ],
    certifications: ["EN 388", "Anti-Static"],
    application: "Electronics assembly, semiconductor manufacturing, EV battery handling & ESD-sensitive component assembly",
    images: [
      "/assets/products/cst-tesd/main.png",
      "/assets/products/cst-tesd/DSC01292.png",
      "/assets/products/cst-tesd/DSC01295.png",
      "/assets/products/cst-tesd/DSC01297.png",
    ]
  },
  {
    slug: "cst-pesd",
    code: "CST/PESD",
    name: "CST PESD — Anti-Static Palm PU Coated",
    category: "anti-static",
    accentColor: "#CFD8DC",
    material: "Synthetic liner with Carbon Fiber",
    sizes: ["8", "9"],
    packaging: "12 Pairs/Poly · 600 Pairs/Bag",
    features: [
      "Anti-Static: Carbon fiber integration protects sensitive electronics from electrostatic discharge",
      "Palm PU Coating: Superior grip and dexterity across the full palm area",
      "Elastic Cuff: Ensures a secure, snug fit"
    ],
    certifications: ["EN 388", "Anti-Static"],
    application: "Electronics assembly, motherboard manufacturing, cleanroom tasks, and ESD-sensitive component handling",
    images: [
      "/assets/products/cst-pesd/main.png",
      "/assets/products/cst-pesd/DSC01339.png"
    ]
  },
  {
    slug: "cst-clc",
    code: "CST/CLC",
    name: "CST CLC — Crinkle Latex Coated Red",
    category: "oil-grip",
    accentColor: "#C62828",
    material: "13 GG Knitting Synthetic Liner with Crinkle Latex coating",
    sizes: ["8", "9"],
    packaging: "12 Pairs/Poly · 600 Pairs/Bag",
    features: [
      "Crinkle Latex: Superior non-slip grip for reliable product handling",
      "Cut Level 1: Basic protection for light tasks",
      "Elastic Cuff: Ensures a secure, snug fit"
    ],
    certifications: ["EN 388"],
    markings: "3121",
    application: "Tyre manufacturing, glass handling, loading and unloading operations, and general material handling requiring heavy grip",
    images: [
      "/assets/products/cst-clc/main.png",
      "/assets/products/cst-clc/DSC01182.png",
      "/assets/products/cst-clc/DSC01184.png",
    ]
  },
  {
    slug: "cst-flexigrip",
    code: "FLEXIGRIP",
    name: "CST FlexiGrip — Nitrile Foam Micro Assembly",
    category: "oil-grip",
    accentColor: "#424242",
    material: "15 GG Knitted Synthetic Special yarn with Nitrile Micro Foam coating",
    sizes: ["8", "9"],
    packaging: "12 Pairs/Poly · 600 Pairs/Bag",
    features: [
      "Nitrile Micro Foam: Provides superior grip when handling oily/ greasy components",
      "15 GG Knitted: Ultra-fine gauge delivers exceptional dexterity & tactile sensitivity",
      "Oil Protection: Keeps hands clean and shielded in greasy work conditions",
      "Elastic Cuff: Ensures a secure, snug fit"
    ],
    certifications: ["EN 388"],
    markings: "4131",
    application: "Micro assembly, precision engineering, automotive component handling & mild oil and grease environments",
    images: [
      "/assets/products/cst-flexigrip/main.png",
      "/assets/products/cst-flexigrip/DSC01219.png",
      "/assets/products/cst-flexigrip/DSC01223.png",
      "/assets/products/cst-flexigrip/DSC01229.png"
    ]
  },
  {
    slug: "cst-cut-c",
    code: "CST/Cut C",
    name: "CST Cut C — HPPE Glass Fiber, DMF Free",
    category: "cut-resistant",
    accentColor: "#78909C",
    material: "13 GG HPPE with Glass Fiber Yarn, Grey PU coating",
    sizes: ["8", "9"],
    packaging: "12 Pairs/Poly · 600 Pairs/Bag",
    features: [
      "Cut Level C: HPPE and glass fiber blend provides high cut resistance",
      "PU Coating: Superior grip and handling control",
      "DMF Free: Skin-friendly coating compliant with CE standards",
      "Elastic Cuff: Ensures a secure, snug fit"
    ],
    certifications: ["EN 388:2016", "DMF Free"],
    markings: "4 x 42 C",
    application: "Metal stamping, glass handling, sharp component assembly, and automotive fabrication requiring cut resistance",
    cutLevel: "C",
    images: [
      "/assets/products/cst-cut-c/main.png",
      "/assets/products/cst-cut-c/DSC01253.png",
      "/assets/products/cst-cut-c/DSC01255.png"
    ]
  },
  {
    slug: "cst-gn-cut-d",
    code: "CST/GN/Cut D",
    name: "CST GN Cut D — HPPE Polyethylene Sandy Finish",
    category: "cut-resistant",
    accentColor: "#388E3C",
    material: "HPPE plus Polyethylene Fiber",
    sizes: ["7", "8", "9"],
    packaging: "12 Pairs/Poly · 600 Pairs/Bag",
    features: [
      "Cut Level D: High-performance HPPE cut protection",
      "Sandy Nitrile: Strong grip and oil resistance",
      "Contact Heat: EN 407 Level 1 protection",
      "Elastic Cuff: Ensures a secure, snug fit"
    ],
    certifications: ["EN 388:2016", "EN 407"],
    markings: "4 x 42 D",
    application: "Wet applications, mild oil and grease handling with sharp objects",
    cutLevel: "D",
    images: [
      "/assets/products/cst-gn-cut-d/main.png",
      "/assets/products/cst-gn-cut-d/DSC01206.png",
      "/assets/products/cst-gn-cut-d/DSC01207.png",
    ]
  },
  {
    slug: "cst-opu-cut-d",
    code: "CST/OPU/Cut D",
    name: "CST OPU Cut D — Orange HPPE, DMF Free",
    category: "cut-resistant",
    accentColor: "#E65100",
    material: "HPPE liner with PE fiber and Elastane",
    sizes: ["8", "9"],
    packaging: "12 Pairs/Poly · 600 Pairs/Bag",
    features: [
      "Cut Level D: HPPE, PE fiber, and elastane blend provides superior abrasion and cut protection",
      "DMF Free: Skin-friendly coating compliant with CE standards",
      "Elastic Cuff: Ensures a secure, snug fit"
    ],
    certifications: ["EN 388:2016", "DMF Free"],
    markings: "4 x 42 D",
    application: "Sharp edge handling, sheet metal work, and glass handling",
    cutLevel: "D",
    images: [
      "/assets/products/cst-opu-cut-d/main.png",
      "/assets/products/cst-opu-cut-d/DSC01264.png",
      "/assets/products/cst-opu-cut-d/DSC01266.png",
    ]
  },
  {
    slug: "cst-bpu-cut-e",
    code: "CST/BPU/Cut E",
    name: "CST BPU Cut E — Blue HPPE, Cut Level E, DMF Free",
    category: "cut-resistant",
    accentColor: "#1565C0",
    material: "13 GG Knitted HPPE with Special yarn for High Cut Level",
    sizes: ["8", "9"],
    packaging: "12 Pairs/Poly · 600 Pairs/Bag",
    features: [
      "Cut Level E: HPPE and special yarn for high cut protection",
      "Black PU Palm Coating: Enhances grip, dexterity, and durability",
      "DMF-Free & Skin-Friendly: CE-compliant for safe, comfortable long wear",
      "Elastic Cuff: Ensures a secure, snug fit"
    ],
    certifications: ["EN 388:2016", "DMF Free"],
    markings: "4 x 42 E",
    application: "Glass Industry, Thin Sheet Metal Handling",
    cutLevel: "E",
    images: [
      "/assets/products/cst-bpu-cut-e/main.png",
      "/assets/products/cst-bpu-cut-e/DSC01234.png",
      "/assets/products/cst-bpu-cut-e/DSC01237.png"
    ]
  },
  {
    slug: "grip-guard-max",
    code: "GRIP GUARD MAX",
    name: "Grip Guard Max — Cut Level D Ultra Micro Foam",
    category: "cut-resistant",
    accentColor: "#1E88E5",
    seoTitle: "Grip Guard Max — Cut Level D Ultra Micro Foam Nitrile Gloves | Cephas",
    seoDescription: "15-gauge HPPE knitted safety glove with black ultra micro foam nitrile coating delivering EN 388 Cut Level D protection for glass handling, sheet metal, and OEM fabrication.",
    seoKeywords: [
      "grip guard max",
      "cut level d gloves",
      "micro foam nitrile cut gloves",
      "glass handling gloves",
      "sheet metal cut gloves",
      "cut resistant gloves manufacturer"
    ],
    material: "15 GG Knitted, HPPE with Special yarn, Ultra Micro foam coating, Elastic Cuff for Snug Fit",
    sizes: ["7", "8", "9"],
    packaging: "12 Pairs/Poly · 600 Pairs/Bag",
    features: [
      "15 GG Knitted HPPE with special yarn for Cut Level D protection",
      "Black Nitrile Ultra Micro Foam Coating enhances grip, dexterity, and performance",
      "Elastic cuff for a comfortable, snug fit"
    ],
    certifications: ["EN 388"],
    markings: "4131",
    application: "Heavy Cut Protection area like Glass Industry, Thin Sheet metal handling, OEM Industry, Heavy machinery, and Wind Mill applications.",
    cutLevel: "D",
    images: ["/assets/products/grip-guard-max/main.png"]
  },
  {
    slug: "impact-pro",
    code: "IMPACT PRO",
    name: "Impact Pro — Cut & Impact Resistant Work Glove",
    category: "cut-resistant",
    accentColor: "#FFB300",
    seoTitle: "Impact Pro — TPR Impact & Cut Level F Work Gloves | Cephas",
    seoDescription: "Heavy-duty impact glove with full-finger TPR rubber armor, sandy nitrile palm, and EN 388 Cut Level F protection (4X4XF P) for construction, metal fabrication, and oil & gas.",
    seoKeywords: [
      "impact pro",
      "tpr impact gloves",
      "cut level f impact gloves",
      "oil and gas impact gloves",
      "heavy duty safety gloves",
      "anti impact work gloves"
    ],
    material: "Cut-resistant liner with Sandy Nitrile coating and full finger TPR impact protection",
    sizes: ["8", "9", "10"],
    packaging: "10 Pairs/Polybag",
    features: [
      "TPR rubber guards protect knuckles, thumb, and full length of fingers from heavy impact",
      "Sandy Nitrile Coating provides two times more grip in wet and oily environments",
      "Lightweight ergonomic design: easy to wear for long shifts and detailed precision work"
    ],
    certifications: ["EN 388"],
    markings: "4X4XF",
    application: "Automotive, Construction, Metal Fabrication, Glass Handling, Precision Assembly & General Industrial.",
    cutLevel: "F",
    images: ["/assets/products/impact-pro/main.png"]
  },
  {
    slug: "nitrigrip-1",
    code: "NITRIGRIP-1",
    name: "NitriGrip-1 — Double Dipped Heavy Oil & Liquid Resistant",
    category: "oil-grip",
    accentColor: "#1565C0",
    seoTitle: "NitriGrip-1 — Double Dipped Oil & Liquid Resistant Gloves | Cephas",
    seoDescription: "Full smooth nitrile base coating plus black sandy nitrile palm delivers double liquid barrier and extreme grip in wet, oily automotive and industrial conditions.",
    seoKeywords: [
      "nitrigrip-1",
      "double dipped nitrile gloves",
      "heavy oil resistant gloves",
      "sandy nitrile grip gloves",
      "mechanic work gloves"
    ],
    material: "15 GG Polyester knitted glove with Blue Smooth Nitrile coating and Black Sandy Nitrile coating",
    sizes: ["8", "9"],
    packaging: "12 Pairs/Poly · 600 Pairs/Bag",
    features: [
      "15G synthetic liner provides lightweight cut protection (Cut Level 1)",
      "Full Dipped Coating: Full nitrile layer shields hands from oil and liquids",
      "Additional Sandy Nitrile Coating delivers superior grip in oily and wet conditions",
      "Elastic cuff for a secure, snug fit"
    ],
    certifications: ["EN 388"],
    markings: "4121",
    application: "Mechanics, maintenance & automotive, Engineering and manufacturing, Construction & carpentry work, Plumbing & utilities, Handling oil objects.",
    cutLevel: "1",
    images: ["/assets/products/nitrigrip-1/main.png"]
  },
  {
    slug: "cst-pet-c",
    code: "CST-PET-C",
    name: "CST PET-C — Eco-Friendly RPET Food Safe Cut Glove",
    category: "cut-resistant",
    accentColor: "#0288D1",
    seoTitle: "CST PET-C — Eco-Friendly RPET Food Safe Cut Level C Gloves | Cephas",
    seoDescription: "Sustainable cut-resistant glove crafted from recycled polyester (RPET) and glass fiber, certified for direct food contact and handling.",
    seoKeywords: [
      "cst pet-c",
      "rpet cut resistant gloves",
      "food safe cut gloves",
      "recycled polyester gloves",
      "food processing gloves"
    ],
    material: "10 GG Blue Polyester, RPET (Recycled Polyester), and Glass Fiber Knit Glove",
    sizes: ["8", "9", "10"],
    packaging: "10 Pairs/Polybag",
    features: [
      "Universal Food Contact: Rigorously tested and certified safe for direct contact with all food types",
      "Eco-Friendly Fiber: Incorporates RPET (recycled polyester) for a sustainable manufacturing approach",
      "Cut Level C protection with high dexterity for food preparation"
    ],
    certifications: ["EN 388", "Food Safe"],
    markings: "4X4XF",
    application: "Handling beverages, dry/wet food processing, farm produce, dairy, alcohol, powders, and general food prep tasks.",
    cutLevel: "C",
    images: ["/assets/products/cst-pet-c/main.png"]
  },
  {
    slug: "cst-kev-h",
    code: "CST-KEV-H",
    name: "CST KEV-H — Heavy-Duty Kevlar® High-Heat & Cut Glove",
    category: "cut-resistant",
    accentColor: "#FBC02D",
    seoTitle: "CST KEV-H — Heavy-Duty Kevlar® High-Heat & Cut Level C Gloves | Cephas",
    seoDescription: "7-gauge 100% Kevlar outer shell with soft cotton inner liner offering dual thermal risk (EN 407 Level 2) and cut protection for foundry, casting, and steel milling.",
    seoKeywords: [
      "cst kev-h",
      "kevlar heat resistant gloves",
      "high temperature work gloves",
      "foundry gloves",
      "en 407 heat gloves"
    ],
    material: "7 GG 100% Aramid (Kevlar®) outer shell with 100% Cotton inner liner",
    sizes: ["Men Size", "Women Size"],
    packaging: "5 Pairs/Polybag",
    features: [
      "Dual-Layer Construction: Kevlar® outer shell with soft cotton interior for comfort",
      "Heat Resistant: Built to withstand elevated temperatures in industrial settings (EN 407)",
      "Premium Kevlar® fiber protects against cuts and thermal hazards",
      "Heavy-Duty: 7-gauge heavy knit design for maximum durability"
    ],
    certifications: ["EN 388"],
    markings: "2X41C · EN 407 · X2XXXX",
    application: "Foundry operations, steel milling, metal casting, high-heat material handling, and extreme thermal conditions.",
    cutLevel: "C",
    images: ["/assets/products/cst-kev-h/main.png"]
  },
  {
    slug: "cst-hppe-f",
    code: "CST-HPPE-F",
    name: "CST HPPE-F — Cut Level F Extended Cuff Food Contact",
    category: "cut-resistant",
    accentColor: "#757575",
    seoTitle: "CST HPPE-F — Cut Level F Extended Cuff Food Contact Gloves | Cephas",
    seoDescription: "Maximum Cut Level F protection with extended forearm cuff, engineered for commercial meat cutting, fish processing, and blade handling.",
    seoKeywords: [
      "cst hppe-f",
      "cut level f food gloves",
      "meat cutting gloves",
      "filleting gloves",
      "food safe cut resistant gloves"
    ],
    material: "10 GG Grey / Raw White HPPE, Steel, and Polyester Knit Gloves with extended long cuff",
    sizes: ["8", "9", "10"],
    packaging: "10 Pairs/Polybag",
    features: [
      "Cut Level F Protection for extreme resistance against sharp edges and blades",
      "Extended Cuff: Longer cuff design to provide enhanced wrist safety and extended forearm coverage",
      "Food Safe: Suitable for direct food contact handling and processing applications"
    ],
    certifications: ["EN 388", "Food Safe"],
    markings: "4X4XF",
    application: "Meat cutting, fish filleting, oyster shucking, food handling, and high-cut hazard operations.",
    cutLevel: "F",
    images: ["/assets/products/cst-hppe-f/main.png"]
  },
  {
    slug: "cst-cut-d-l",
    code: "CST-CUT-D-L",
    name: "CST Cut D-L — Cow Split Leather Palm & Extended Canvas Cuff",
    category: "cut-resistant",
    accentColor: "#8D6E63",
    seoTitle: "CST Cut D-L — Leather Palm & Extended Canvas Cuff Cut Gloves | Cephas",
    seoDescription: "10-gauge HPPE Cut Level D liner reinforced with cow split leather palm, 8cm protective canvas cuff, and aramid stitching for welding prep and metal handling.",
    seoKeywords: [
      "cst cut d-l",
      "leather palm cut gloves",
      "canvas cuff safety gloves",
      "welding prep gloves",
      "metal fabrication cut gloves"
    ],
    material: "10 GG HPPE Knit Glove with Cow Split Leather Palm & 5 square fingertips, 8cm canvas cuff, and aramid stitching",
    sizes: ["7", "8", "9", "10", "11"],
    packaging: "10 Pairs/Polybag",
    features: [
      "Cut & Heat Protection: Cut Level D liner resists sharp edges and thermal contact",
      "Leather Palm & Tips: Cow split leather adds heavy grip, abrasion, and puncture safety",
      "Extended Protection: 37cm total length with 8cm canvas cuff shields forearms",
      "Aramid Stitched: Heavy-duty thread ensures strong seams and burn resistance"
    ],
    certifications: ["EN 388", "EN 407"],
    markings: "4X44D · EN 407 · X1XXXX",
    application: "Metal handling, glass processing, welding prep, construction, and high-cut/thermal hazard tasks.",
    cutLevel: "D",
    images: ["/assets/products/cst-cut-d-l/main.png"]
  },
  {
    slug: "cst-aram-f",
    code: "CST-ARAM-F",
    name: "CST ARAM-F — Para-Aramid Cut Level F Cross-Stitched Leather",
    category: "cut-resistant",
    accentColor: "#C0CA33",
    seoTitle: "CST ARAM-F — Para-Aramid Cut Level F Cross-Stitched Leather Gloves | Cephas",
    seoDescription: "Heavy-duty para-aramid shell with cross-stitched cow split leather palm providing EN 388 Cut Level F and EN 407 contact heat resistance for heavy stamping and glass handling.",
    seoKeywords: [
      "cst aram-f",
      "para aramid cut level f",
      "cross stitched leather gloves",
      "heavy stamping gloves",
      "glass manufacturing gloves"
    ],
    material: "10 GG Aramid/Steel plated Knit Glove Cross Stitched with Cow Split Leather Palm",
    sizes: ["7", "8", "9", "10", "11"],
    packaging: "10 Pairs/Polybag",
    features: [
      "Max Cut Protection: Cut Level F liner resists extreme sharp edges and blades",
      "Para-Aramid Shell: Heat-resistant alternative to standard HPPE materials",
      "Reinforced Leather Palm: Cow split leather with cross-stitching adds heavy grip",
      "Aramid Stitched: Burn-resistant thread ensures durable seam strength"
    ],
    certifications: ["EN 388"],
    markings: "4X44F · EN 407 · X1XXXX",
    application: "Metal stamping, glass handling, heavy fabrication, and high-cut hazard tasks.",
    cutLevel: "F",
    images: ["/assets/products/cst-aram-f/main.png"]
  },
  {
    slug: "cst-hppe-fl",
    code: "CST-HPPE-FL",
    name: "CST HPPE-FL — Cut Level F Leather Palm High Dexterity",
    category: "cut-resistant",
    accentColor: "#616161",
    seoTitle: "CST HPPE-FL — Cut Level F Ergonomic Leather Palm Gloves | Cephas",
    seoDescription: "Ergonomic 10-gauge HPPE Cut Level F liner with natural cow split leather palm and aramid stitching for precision sheet metal and blade maintenance.",
    seoKeywords: [
      "cst hppe-fl",
      "cut level f leather palm",
      "blade maintenance gloves",
      "precision sheet metal gloves"
    ],
    material: "10 GG HPPE, Steel, and Polyester Knit Glove with Natural Cow Split Leather Palm",
    sizes: ["7", "8", "9", "10", "11"],
    packaging: "10 Pairs/Polybag",
    features: [
      "Max Cut Protection: Cut Level F liner protects against sharp hazards",
      "Leather Palm: Natural cow split leather adds heavy grip and puncture safety",
      "High Dexterity: Ergonomic fit maintains dexterity and extended service life",
      "Aramid Stitched: Heavy-duty aramid thread ensures long-lasting seams"
    ],
    certifications: ["EN 388"],
    markings: "4X44F · EN 407 · X1XXXX",
    application: "Precision sheet metal handling, automotive assembly, heavy recycling sorting, and blade maintenance.",
    cutLevel: "F",
    images: ["/assets/products/cst-hppe-fl/main.png"]
  },
  {
    slug: "cst-slv-d",
    code: "CST-SLV-D",
    name: "CST SLV-D — Cut Level D Protective Arm Sleeve",
    category: "cut-resistant",
    accentColor: "#546E7A",
    seoTitle: "CST SLV-D — Cut Level D Protective Arm Sleeve with Thumb Slot | Cephas",
    seoDescription: "13-gauge HPPE Cut Level D arm sleeve featuring adjustable top Velcro strap and thumb slot design for HVAC, glass transport, and ductwork safety.",
    seoKeywords: [
      "cst slv-d",
      "cut level d arm sleeve",
      "protective arm sleeve",
      "glass handling arm sleeve",
      "hvac safety sleeve"
    ],
    material: "13 GG raw white HPPE and glass fiber protective sleeve with thumb slot and Velcro strap",
    sizes: ["Different Lengths Available"],
    packaging: "5 Pairs/Polybag",
    features: [
      "High Cut Resistance: Rated EN388 Cut Level D to protect arms from sharp edges",
      "Adjustable Fit: Top Velcro strap allows a customized, slip-free fit on the upper arm",
      "Fine Gauge Comfort: 13 GG knit provides high flexibility and breathable wear",
      "Thumb Slot Design: Keeps the sleeve secured to prevent riding up during movement"
    ],
    certifications: ["EN 388"],
    markings: "3X42D",
    application: "HVAC ductwork installation, glass pane transport, metal stamping maintenance, and appliance manufacturing.",
    cutLevel: "D",
    images: ["/assets/products/cst-slv-d/main.png"]
  },
  {
    slug: "cst-heat",
    code: "CST-HEAT",
    name: "CST Heat — Aluminized Back Extreme Radiant Heat Mitten",
    category: "cut-resistant",
    accentColor: "#B0BEC5",
    seoTitle: "CST Heat — Aluminized Radiant Heat & Foundry Mitten | Cephas",
    seoDescription: "Aluminized radiant heat reflection shield with wool felt insulation and aramid palm for extreme heat foundry, ceramics, welding, and molten metal handling.",
    seoKeywords: [
      "cst heat",
      "aluminized heat mitten",
      "extreme heat gloves",
      "foundry mittens",
      "radiant heat resistant gloves 400C"
    ],
    material: "Aramid 5 Finger Mitten with Aluminized Back, Wool Felt Insulation, and Cotton lining",
    sizes: ["One Size Fits All"],
    packaging: "5 Pairs/Poly",
    features: [
      "Radiant Heat Shield: Aluminized back reflects radiant heat away from the hand",
      "Thermal Insulation: Wool felt layer provides exceptional heat resistance",
      "Aramid Strength: Aramid palm, front cuff, and stitching offer extreme durability",
      "Cotton Lined: Soft cotton lining absorbs sweat for extended comfort"
    ],
    certifications: ["EN 388"],
    markings: "3X44E · EN 407 · 4344X4",
    application: "Glass manufacturing, ceramics processing, welding, foundry work, and extreme radiant heat handling.",
    cutLevel: "E",
    images: ["/assets/products/cst-heat/main.png"]
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getRelatedProducts(slug: string, limit: number = 3): Product[] {
  const current = getProductBySlug(slug);
  if (!current) return products.slice(0, limit);
  return products
    .filter(p => p.slug !== slug && p.category === current.category)
    .concat(products.filter(p => p.slug !== slug && p.category !== current.category))
    .slice(0, limit);
}
