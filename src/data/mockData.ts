export interface Property {
  id: string;
  title: string;
  price: number;
  address: string;
  city: string;
  state: string;
  zip: string;
  beds: number;
  baths: number;
  sqft: number;
  type: "House" | "Apartment" | "Condo" | "Townhouse";
  status: "For Sale" | "For Rent";
  images: string[];
  description: string;
  amenities: string[];
  neighborhoodNotes: string;
  agentId: string;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  phone: string;
  email: string;
  image: string;
  bio: string;
}

export const MOCK_AGENTS: Agent[] = [
  {
    id: "a1",
    name: "Spiritman",
    title: "Senior Real Estate Agent",
    phone: "+234 803-666-3555",
    email: "contact@bekezville.com",
    image: "https://picsum.photos/seed/agent1/400/400",
    bio: "An experienced agent dealing with top real estate properties in Nigeria."
  }
];

export const MOCK_PROPERTIES: Property[] = [
  {
    id: "p1",
    title: "CITY PEARL & GARDEN ESTATE 2.0 – ILEYA PROMO",
    price: 70000000,
    address: "Beside Alaro City",
    city: "Epe",
    state: "Lagos",
    zip: "106101",
    beds: 0,
    baths: 0,
    sqft: 500,
    type: "House",
    status: "For Sale",
    images: [
      "https://picsum.photos/seed/nigeria1a/1200/800",
      "https://picsum.photos/seed/nigeria1b/1200/800"
    ],
    description: "City Pearl & Garden Estate 2.0. One of the best properties in Nigeria and Beyond.",
    amenities: ["Good Road Network", "Security", "Electricity"],
    neighborhoodNotes: "Fast-developing neighborhood.",
    agentId: "a1"
  },
  {
    id: "p2",
    title: "AYHOMES LUXURY BUNGALOWS",
    price: 55000000,
    address: "Igando",
    city: "Ibeju Lekki",
    state: "Lagos",
    zip: "105101",
    beds: 4,
    baths: 4,
    sqft: 600,
    type: "House",
    status: "For Sale",
    images: [
      "https://picsum.photos/seed/nigeria2a/1200/800",
      "https://picsum.photos/seed/nigeria2b/1200/800"
    ],
    description: "AYHOMES LUXURY BUNGALOWS located in Igando, Ibeju Lekki, Lagos State.",
    amenities: ["Luxury Finishes", "Ample Parking", "Gated Estate"],
    neighborhoodNotes: "Close to major landmarks in Ibeju Lekki.",
    agentId: "a1"
  },
  {
    id: "p3",
    title: "City Pearl and Garden Estate",
    price: 40000000,
    address: "Beside Alaro City, Lekki-Epe Expressway",
    city: "Epe",
    state: "Lagos",
    zip: "106101",
    beds: 0,
    baths: 0,
    sqft: 500,
    type: "House",
    status: "For Sale",
    images: [
      "https://picsum.photos/seed/nigeria3a/1200/800"
    ],
    description: "City Pearl and Garden Estate, Beside Alaro City.",
    amenities: ["Perimeter Fencing", "Gatehouse"],
    neighborhoodNotes: "Located along the Lekki-Epe Expressway.",
    agentId: "a1"
  },
  {
    id: "p4",
    title: "Celebration Parkland Estate",
    price: 80000000,
    address: "Inside Idera Government Scheme Eleko",
    city: "Eleko",
    state: "Lagos",
    zip: "105101",
    beds: 0,
    baths: 0,
    sqft: 500,
    type: "House",
    status: "For Sale",
    images: [
      "https://picsum.photos/seed/nigeria4a/1200/800"
    ],
    description: "Celebration Parkland Estate located inside Idera Government Scheme Eleko, Off Lekki-Epe Expressway. (About 15mins to the Dangote Refinery Complex).",
    amenities: ["Government Scheme", "Secure Environment"],
    neighborhoodNotes: "About 15mins to the Dangote Refinery Complex.",
    agentId: "a1"
  },
  {
    id: "p5",
    title: "METRO AND CASTLE HOMES",
    price: 135000000,
    address: "Metro Homes, Atlantic Layout Estates, General Paint Bus Stop",
    city: "Ajah",
    state: "Lagos",
    zip: "101245",
    beds: 4,
    baths: 4,
    sqft: 800,
    type: "House",
    status: "For Sale",
    images: [
      "https://picsum.photos/seed/nigeria5a/1200/800"
    ],
    description: "METRO AND CASTLE HOMES in Metro Homes, Atlantic Layout Estates, Ajah.",
    amenities: ["Swimming Pool", "24/7 Security", "Gym"],
    neighborhoodNotes: "Located at General Paint Bus Stop, Ajah.",
    agentId: "a1"
  },
  {
    id: "p6",
    title: "CASTLE WATERFRONT ESTATE, CHEVRON LEKKI",
    price: 150000000,
    address: "CGXJ+W7F, Chevron Dr",
    city: "Lekki",
    state: "Lagos",
    zip: "106104",
    beds: 0,
    baths: 0,
    sqft: 300,
    type: "House",
    status: "For Sale",
    images: [
      "https://picsum.photos/seed/nigeria6a/1200/800"
    ],
    description: "CASTLE WATERFRONT ESTATE, CHEVRON LEKKI located at Chevron Dr, Lekki Penninsula II.",
    amenities: ["Waterfront View", "High Security"],
    neighborhoodNotes: "Located in the prestigious Chevron area of Lekki.",
    agentId: "a1"
  }
];
