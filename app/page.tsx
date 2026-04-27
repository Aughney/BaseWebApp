import { Home, TrendingUp, Wallet, Zap } from "lucide-react"
import { PropertyCard } from "@/components/dashboard/property-card"
import { Card, CardContent } from "@/components/ui/card"
import { properties, upgrades } from "@/lib/mock-data"
import { formatCurrency } from "@/lib/utils"

export default function DashboardPage() {
  const totalProperties = properties.length
  const totalUpgrades = upgrades.length
  const totalInvested = upgrades.reduce((sum, u) => sum + u.cost, 0)
  const avgScore = Math.round(
    properties.reduce((sum, p) => sum + p.energyScore, 0) / properties.length
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Your Properties</h1>
          <p className="mt-2 text-muted-foreground">
            Track energy upgrades and improvements across your property portfolio.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Home className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Properties</p>
                <p className="text-2xl font-bold">{totalProperties}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Upgrades</p>
                <p className="text-2xl font-bold">{totalUpgrades}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Wallet className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Invested</p>
                <p className="text-2xl font-bold">{formatCurrency(totalInvested)}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg. Energy Score</p>
                <p className="text-2xl font-bold">{avgScore}/100</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Property Grid */}
        <div>
          <h2 className="text-xl font-semibold mb-4">All Properties</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
