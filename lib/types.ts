export interface Property {
  id: string
  address: string
  city: string
  image: string
  energyScore: number
  purchaseDate: string
  squareMeters: number
  yearBuilt: number
  bedrooms: number
  eircode: string
}

export interface Upgrade {
  id: string
  propertyId: string
  category: UpgradeCategory
  title: string
  description: string
  date: string
  cost: number
  energyImpact: number
  contractorId?: string
  documents: Document[]
}

export type UpgradeCategory =
  | "insulation"
  | "heating"
  | "boiler"
  | "piping"
  | "windows"
  | "doors"
  | "solar"
  | "ventilation"
  | "lighting"
  | "appliances"
  | "other"

export interface Contractor {
  id: string
  name: string
  trade: string
  phone: string
  email: string
  rating: number
  website?: string
}

export interface Document {
  id: string
  name: string
  type: "receipt" | "warranty" | "certificate" | "permit" | "other"
  uploadDate: string
  url: string
}

export const CATEGORY_LABELS: Record<UpgradeCategory, string> = {
  insulation: "Insulation",
  heating: "Heating System",
  boiler: "Boiler",
  piping: "Piping",
  windows: "Windows",
  doors: "Doors",
  solar: "Solar Panels",
  ventilation: "Ventilation",
  lighting: "Lighting",
  appliances: "Appliances",
  other: "Other",
}

export const CATEGORY_ICONS: Record<UpgradeCategory, string> = {
  insulation: "Home",
  heating: "Flame",
  boiler: "Droplets",
  piping: "Pipette",
  windows: "Square",
  doors: "DoorOpen",
  solar: "Sun",
  ventilation: "Wind",
  lighting: "Lightbulb",
  appliances: "Refrigerator",
  other: "Wrench",
}
