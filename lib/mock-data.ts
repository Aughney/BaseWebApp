import type { Property, Upgrade, Contractor, Document } from "./types"

export const contractors: Contractor[] = [
  {
    id: "c1",
    name: "EcoHeat Solutions",
    trade: "Heating & Insulation",
    phone: "+353 1 234 5678",
    email: "info@ecoheat.ie",
    rating: 4.8,
    website: "https://ecoheat.ie",
  },
  {
    id: "c2",
    name: "Murphy Plumbing & Heating",
    trade: "Plumbing",
    phone: "+353 1 345 6789",
    email: "contact@murphyplumbing.ie",
    rating: 4.6,
  },
  {
    id: "c3",
    name: "SolarIreland",
    trade: "Solar Installation",
    phone: "+353 1 456 7890",
    email: "sales@solarireland.ie",
    rating: 4.9,
    website: "https://solarireland.ie",
  },
  {
    id: "c4",
    name: "Byrne Windows & Doors",
    trade: "Windows & Doors",
    phone: "+353 1 567 8901",
    email: "info@byrnewindows.ie",
    rating: 4.7,
  },
]

export const properties: Property[] = [
  {
    id: "p1",
    address: "42 Willow Park Road",
    city: "Dublin 6",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
    energyScore: 72,
    purchaseDate: "2018-03-15",
    squareMeters: 145,
    yearBuilt: 1985,
    bedrooms: 4,
    eircode: "D06 X2Y3",
  },
  {
    id: "p2",
    address: "15 Harbour View",
    city: "Dún Laoghaire",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    energyScore: 58,
    purchaseDate: "2020-07-22",
    squareMeters: 98,
    yearBuilt: 1972,
    bedrooms: 3,
    eircode: "A96 T4R2",
  },
  {
    id: "p3",
    address: "8 The Meadows",
    city: "Galway",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    energyScore: 85,
    purchaseDate: "2015-11-08",
    squareMeters: 180,
    yearBuilt: 2005,
    bedrooms: 5,
    eircode: "H91 K3X7",
  },
]

export const upgrades: Upgrade[] = [
  // Property 1 upgrades
  {
    id: "u1",
    propertyId: "p1",
    category: "insulation",
    title: "Attic Insulation Upgrade",
    description: "Increased attic insulation from 100mm to 400mm mineral wool. Improved thermal performance significantly.",
    date: "2019-02-20",
    cost: 1800,
    energyImpact: 12,
    contractorId: "c1",
    documents: [
      { id: "d1", name: "SEAI Grant Confirmation", type: "certificate", uploadDate: "2019-02-25", url: "#" },
      { id: "d2", name: "Invoice - EcoHeat", type: "receipt", uploadDate: "2019-02-21", url: "#" },
    ],
  },
  {
    id: "u2",
    propertyId: "p1",
    category: "boiler",
    title: "Condensing Boiler Installation",
    description: "Replaced 20-year-old boiler with A-rated condensing gas boiler. 92% efficiency rating.",
    date: "2020-11-15",
    cost: 3200,
    energyImpact: 15,
    contractorId: "c2",
    documents: [
      { id: "d3", name: "Boiler Warranty", type: "warranty", uploadDate: "2020-11-16", url: "#" },
      { id: "d4", name: "Gas Safe Certificate", type: "certificate", uploadDate: "2020-11-15", url: "#" },
    ],
  },
  {
    id: "u3",
    propertyId: "p1",
    category: "windows",
    title: "Triple Glazed Windows - Front",
    description: "Installed triple glazed windows on front of house. Argon-filled with low-E coating.",
    date: "2021-06-10",
    cost: 8500,
    energyImpact: 10,
    contractorId: "c4",
    documents: [
      { id: "d5", name: "Window Specifications", type: "other", uploadDate: "2021-06-10", url: "#" },
    ],
  },
  {
    id: "u4",
    propertyId: "p1",
    category: "heating",
    title: "Smart Thermostat Installation",
    description: "Installed Nest Learning Thermostat with zone control for improved heating efficiency.",
    date: "2022-01-08",
    cost: 450,
    energyImpact: 5,
    documents: [],
  },
  {
    id: "u5",
    propertyId: "p1",
    category: "piping",
    title: "Hot Water Cylinder Insulation",
    description: "Added 80mm jacket to hot water cylinder and insulated all accessible hot water pipes.",
    date: "2022-09-14",
    cost: 280,
    energyImpact: 3,
    contractorId: "c1",
    documents: [],
  },
  {
    id: "u6",
    propertyId: "p1",
    category: "lighting",
    title: "LED Lighting Upgrade",
    description: "Replaced all halogen downlights with LED equivalents. 42 lights total.",
    date: "2023-03-22",
    cost: 620,
    energyImpact: 4,
    documents: [
      { id: "d6", name: "Purchase Receipt", type: "receipt", uploadDate: "2023-03-22", url: "#" },
    ],
  },
  // Property 2 upgrades
  {
    id: "u7",
    propertyId: "p2",
    category: "insulation",
    title: "Cavity Wall Insulation",
    description: "Pumped cavity walls with bonded bead insulation. Walls were previously unfilled.",
    date: "2021-04-12",
    cost: 1400,
    energyImpact: 15,
    contractorId: "c1",
    documents: [
      { id: "d7", name: "SEAI Grant Certificate", type: "certificate", uploadDate: "2021-04-15", url: "#" },
    ],
  },
  {
    id: "u8",
    propertyId: "p2",
    category: "doors",
    title: "Composite Front Door",
    description: "Installed high-security composite door with triple glazed panel. U-value 0.9.",
    date: "2022-02-28",
    cost: 2100,
    energyImpact: 3,
    contractorId: "c4",
    documents: [],
  },
  {
    id: "u9",
    propertyId: "p2",
    category: "ventilation",
    title: "Demand Controlled Ventilation",
    description: "Installed humidity-sensing bathroom extractors and trickle vents throughout.",
    date: "2022-08-05",
    cost: 1850,
    energyImpact: 4,
    documents: [
      { id: "d8", name: "Installation Manual", type: "other", uploadDate: "2022-08-05", url: "#" },
    ],
  },
  {
    id: "u10",
    propertyId: "p2",
    category: "boiler",
    title: "Boiler Service & Upgrade",
    description: "Full boiler service with new programmer and TRVs on all radiators.",
    date: "2023-10-18",
    cost: 890,
    energyImpact: 5,
    contractorId: "c2",
    documents: [
      { id: "d9", name: "Service Report", type: "certificate", uploadDate: "2023-10-18", url: "#" },
    ],
  },
  {
    id: "u11",
    propertyId: "p2",
    category: "insulation",
    title: "Internal Wall Insulation - North Wall",
    description: "Added 60mm PIR insulation board to cold north-facing wall in living room.",
    date: "2024-01-20",
    cost: 2400,
    energyImpact: 8,
    contractorId: "c1",
    documents: [],
  },
  // Property 3 upgrades
  {
    id: "u12",
    propertyId: "p3",
    category: "solar",
    title: "6kW Solar PV System",
    description: "Installed 16-panel solar array on south-facing roof with battery storage.",
    date: "2019-08-10",
    cost: 12500,
    energyImpact: 20,
    contractorId: "c3",
    documents: [
      { id: "d10", name: "MCS Certificate", type: "certificate", uploadDate: "2019-08-12", url: "#" },
      { id: "d11", name: "Panel Warranty", type: "warranty", uploadDate: "2019-08-10", url: "#" },
      { id: "d12", name: "Grid Connection Agreement", type: "permit", uploadDate: "2019-08-15", url: "#" },
    ],
  },
  {
    id: "u13",
    propertyId: "p3",
    category: "heating",
    title: "Air Source Heat Pump",
    description: "Installed 12kW air-to-water heat pump replacing oil boiler. COP 3.8.",
    date: "2021-05-22",
    cost: 14000,
    energyImpact: 25,
    contractorId: "c1",
    documents: [
      { id: "d13", name: "SEAI Grant Approval", type: "certificate", uploadDate: "2021-05-01", url: "#" },
      { id: "d14", name: "Heat Pump Warranty", type: "warranty", uploadDate: "2021-05-22", url: "#" },
    ],
  },
  {
    id: "u14",
    propertyId: "p3",
    category: "windows",
    title: "Full House Triple Glazing",
    description: "Replaced all windows with A++ rated triple glazed units. 14 windows total.",
    date: "2020-03-15",
    cost: 18000,
    energyImpact: 15,
    contractorId: "c4",
    documents: [
      { id: "d15", name: "Window Specs & U-Values", type: "other", uploadDate: "2020-03-16", url: "#" },
    ],
  },
  {
    id: "u15",
    propertyId: "p3",
    category: "appliances",
    title: "EV Charger Installation",
    description: "Installed 7kW home EV charger with smart scheduling and solar integration.",
    date: "2022-11-30",
    cost: 1200,
    energyImpact: 2,
    contractorId: "c3",
    documents: [],
  },
  {
    id: "u16",
    propertyId: "p3",
    category: "insulation",
    title: "Floor Insulation",
    description: "Insulated suspended timber floor with 150mm mineral wool between joists.",
    date: "2018-02-14",
    cost: 2800,
    energyImpact: 8,
    contractorId: "c1",
    documents: [],
  },
]

export function getPropertyUpgrades(propertyId: string): Upgrade[] {
  return upgrades.filter((u) => u.propertyId === propertyId).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id)
}

export function getContractorById(id: string): Contractor | undefined {
  return contractors.find((c) => c.id === id)
}

export function getTotalInvestment(propertyId: string): number {
  return getPropertyUpgrades(propertyId).reduce((sum, u) => sum + u.cost, 0)
}

export function getCategoryScores(propertyId: string): { category: string; score: number }[] {
  const propertyUpgrades = getPropertyUpgrades(propertyId)
  const categoryMap = new Map<string, number>()
  
  propertyUpgrades.forEach((u) => {
    const current = categoryMap.get(u.category) || 0
    categoryMap.set(u.category, current + u.energyImpact)
  })
  
  return Array.from(categoryMap.entries())
    .map(([category, score]) => ({ category, score }))
    .sort((a, b) => b.score - a.score)
}
