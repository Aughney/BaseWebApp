import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-IE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

export function getEnergyRating(score: number): {
  rating: string
  color: string
  bgColor: string
} {
  if (score >= 90) return { rating: "A", color: "text-energy-a", bgColor: "bg-energy-a" }
  if (score >= 75) return { rating: "B", color: "text-energy-b", bgColor: "bg-energy-b" }
  if (score >= 60) return { rating: "C", color: "text-energy-c", bgColor: "bg-energy-c" }
  if (score >= 45) return { rating: "D", color: "text-energy-d", bgColor: "bg-energy-d" }
  if (score >= 30) return { rating: "E", color: "text-energy-e", bgColor: "bg-energy-e" }
  if (score >= 15) return { rating: "F", color: "text-energy-f", bgColor: "bg-energy-f" }
  return { rating: "G", color: "text-energy-g", bgColor: "bg-energy-g" }
}
