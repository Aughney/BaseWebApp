import Link from "next/link"
import Image from "next/image"
import { MapPin, Calendar, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { EnergyScoreRing } from "@/components/property/energy-score-ring"
import type { Property } from "@/lib/types"
import { formatDate, formatCurrency } from "@/lib/utils"
import { getPropertyUpgrades, getTotalInvestment } from "@/lib/mock-data"

interface PropertyCardProps {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  const upgrades = getPropertyUpgrades(property.id)
  const totalInvestment = getTotalInvestment(property.id)
  const lastUpgrade = upgrades[0]

  return (
    <Link href={`/property/${property.id}`}>
      <Card className="group overflow-hidden transition-all hover:shadow-lg hover:border-primary/20">
        <div className="relative h-48 overflow-hidden">
          <Image
            src={property.image}
            alt={property.address}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute bottom-3 right-3">
            <div className="rounded-full bg-background/95 p-1 backdrop-blur">
              <EnergyScoreRing score={property.energyScore} size="sm" showLabel={false} />
            </div>
          </div>
        </div>
        <CardContent className="p-5">
          <div className="space-y-3">
            <div>
              <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
                {property.address}
              </h3>
              <div className="flex items-center gap-1.5 mt-1 text-muted-foreground text-sm">
                <MapPin className="h-3.5 w-3.5" />
                <span>{property.city}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <div>
                <p className="text-muted-foreground">Upgrades</p>
                <p className="font-medium">{upgrades.length}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Invested</p>
                <p className="font-medium">{formatCurrency(totalInvestment)}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Built</p>
                <p className="font-medium">{property.yearBuilt}</p>
              </div>
            </div>

            {lastUpgrade && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t border-border">
                <Calendar className="h-3.5 w-3.5" />
                <span>Last upgrade: {formatDate(lastUpgrade.date)}</span>
              </div>
            )}

            <div className="flex items-center justify-end pt-1">
              <span className="text-sm text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                View Details
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
