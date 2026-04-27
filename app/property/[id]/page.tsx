import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Ruler,
  BedDouble,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EnergyScoreRing } from "@/components/property/energy-score-ring"
import { StatCard } from "@/components/property/stat-card"
import { UpgradeTimeline } from "@/components/property/upgrade-timeline"
import { CategoryBreakdown } from "@/components/property/category-breakdown"
import { DocumentGrid } from "@/components/property/document-grid"
import { ContractorList } from "@/components/property/contractor-card"
import { AddUpgradeDialog } from "@/components/property/upgrade-form"
import {
  getPropertyById,
  getPropertyUpgrades,
  getTotalInvestment,
  getCategoryScores,
  getContractorById,
} from "@/lib/mock-data"
import { formatCurrency, formatDate } from "@/lib/utils"

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const property = getPropertyById(id)

  if (!property) {
    notFound()
  }

  const upgrades = getPropertyUpgrades(id)
  const totalInvestment = getTotalInvestment(id)
  const categoryScores = getCategoryScores(id)
  const totalEnergyImpact = upgrades.reduce((sum, u) => sum + u.energyImpact, 0)

  // Collect all documents from upgrades
  const allDocuments = upgrades.flatMap((u) => u.documents)

  // Collect contractors with job counts
  const contractorMap = new Map<string, number>()
  upgrades.forEach((u) => {
    if (u.contractorId) {
      contractorMap.set(u.contractorId, (contractorMap.get(u.contractorId) || 0) + 1)
    }
  })
  const contractorsWithCounts = Array.from(contractorMap.entries())
    .map(([contractorId, jobCount]) => ({
      contractor: getContractorById(contractorId)!,
      jobCount,
    }))
    .filter((c) => c.contractor)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-64 sm:h-80">
        <Image
          src={property.image}
          alt={property.address}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute top-4 left-4">
          <Link href="/">
            <Button variant="secondary" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
        <div className="space-y-8 pb-12">
          {/* Property Header */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-balance">
                {property.address}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {property.city}, {property.eircode}
                </span>
                <span className="flex items-center gap-1.5">
                  <Ruler className="h-4 w-4" />
                  {property.squareMeters} m&sup2;
                </span>
                <span className="flex items-center gap-1.5">
                  <BedDouble className="h-4 w-4" />
                  {property.bedrooms} beds
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  Built {property.yearBuilt}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <EnergyScoreRing score={property.energyScore} size="lg" />
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Upgrades"
              value={upgrades.length}
              icon={TrendingUp}
              description="Improvements made"
            />
            <StatCard
              title="Total Invested"
              value={formatCurrency(totalInvestment)}
              icon={Wallet}
              description="In upgrades"
            />
            <StatCard
              title="Energy Impact"
              value={`+${totalEnergyImpact} pts`}
              icon={Zap}
              description="Score improvement"
            />
            <StatCard
              title="Purchase Date"
              value={formatDate(property.purchaseDate)}
              icon={Calendar}
              description="Property acquired"
            />
          </div>

          {/* Tabbed Content */}
          <Tabs defaultValue="timeline" className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <TabsList>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="energy">Energy</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
                <TabsTrigger value="contractors">Contractors</TabsTrigger>
              </TabsList>
              <AddUpgradeDialog propertyId={property.id} />
            </div>

            <TabsContent value="timeline" className="mt-6">
              <UpgradeTimeline upgrades={upgrades} />
            </TabsContent>

            <TabsContent value="energy" className="mt-6">
              <div className="grid gap-6 lg:grid-cols-2">
                <CategoryBreakdown data={categoryScores} />
                <div className="space-y-4">
                  <h3 className="font-semibold">Energy Rating Explained</h3>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <p>
                      Your energy score is calculated based on the upgrades and
                      improvements made to your property. Each upgrade contributes
                      points to your overall efficiency rating.
                    </p>
                    <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium">
                      <div className="rounded bg-energy-a p-2 text-white">A</div>
                      <div className="rounded bg-energy-b p-2 text-white">B</div>
                      <div className="rounded bg-energy-c p-2 text-white">C</div>
                      <div className="rounded bg-energy-d p-2 text-white">D</div>
                      <div className="rounded bg-energy-e p-2 text-white">E</div>
                      <div className="rounded bg-energy-f p-2 text-white">F</div>
                      <div className="rounded bg-energy-g p-2 text-white">G</div>
                    </div>
                    <p>
                      A rating of <strong>A</strong> (90-100) indicates excellent
                      energy efficiency, while <strong>G</strong> (0-14) indicates
                      significant room for improvement.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="documents" className="mt-6">
              <DocumentGrid documents={allDocuments} />
            </TabsContent>

            <TabsContent value="contractors" className="mt-6">
              <ContractorList contractors={contractorsWithCounts} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
