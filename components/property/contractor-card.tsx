import { Phone, Mail, Globe, Star, Wrench } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Contractor } from "@/lib/types"

interface ContractorCardProps {
  contractor: Contractor
  jobCount: number
}

export function ContractorCard({ contractor, jobCount }: ContractorCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3 flex-1">
            <div>
              <h4 className="font-semibold">{contractor.name}</h4>
              <p className="text-sm text-muted-foreground">{contractor.trade}</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="text-sm font-medium">{contractor.rating}</span>
              </div>
              <Badge variant="secondary" className="text-xs">
                {jobCount} {jobCount === 1 ? "job" : "jobs"}
              </Badge>
            </div>

            <div className="space-y-1.5 text-sm">
              <a
                href={`tel:${contractor.phone}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                {contractor.phone}
              </a>
              <a
                href={`mailto:${contractor.email}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                {contractor.email}
              </a>
              {contractor.website && (
                <a
                  href={contractor.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Website
                </a>
              )}
            </div>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <Wrench className="h-6 w-6 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface ContractorListProps {
  contractors: { contractor: Contractor; jobCount: number }[]
}

export function ContractorList({ contractors }: ContractorListProps) {
  if (contractors.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <Wrench className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>No contractors on record.</p>
        <p className="text-sm">Contractors will appear here when you add upgrades.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {contractors.map(({ contractor, jobCount }) => (
        <ContractorCard
          key={contractor.id}
          contractor={contractor}
          jobCount={jobCount}
        />
      ))}
    </div>
  )
}
