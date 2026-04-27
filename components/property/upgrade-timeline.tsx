"use client"

import {
  Home,
  Flame,
  Droplets,
  Pipette,
  Square,
  DoorOpen,
  Sun,
  Wind,
  Lightbulb,
  Refrigerator,
  Wrench,
  FileText,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Upgrade, UpgradeCategory } from "@/lib/types"
import { CATEGORY_LABELS } from "@/lib/types"
import { formatDate, formatCurrency } from "@/lib/utils"
import { getContractorById } from "@/lib/mock-data"

const categoryIcons: Record<UpgradeCategory, typeof Home> = {
  insulation: Home,
  heating: Flame,
  boiler: Droplets,
  piping: Pipette,
  windows: Square,
  doors: DoorOpen,
  solar: Sun,
  ventilation: Wind,
  lighting: Lightbulb,
  appliances: Refrigerator,
  other: Wrench,
}

interface UpgradeTimelineProps {
  upgrades: Upgrade[]
}

function UpgradeItem({ upgrade }: { upgrade: Upgrade }) {
  const [expanded, setExpanded] = useState(false)
  const Icon = categoryIcons[upgrade.category]
  const contractor = upgrade.contractorId
    ? getContractorById(upgrade.contractorId)
    : null

  return (
    <div className="relative pl-8 pb-8 last:pb-0">
      {/* Timeline line */}
      <div className="absolute left-[11px] top-8 bottom-0 w-0.5 bg-border last:hidden" />
      
      {/* Timeline dot */}
      <div className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 ring-4 ring-background">
        <Icon className="h-3.5 w-3.5 text-primary" />
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-semibold">{upgrade.title}</h4>
                <Badge variant="secondary" className="text-xs">
                  {CATEGORY_LABELS[upgrade.category]}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{formatDate(upgrade.date)}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-semibold">{formatCurrency(upgrade.cost)}</p>
                <p className="text-xs text-primary">+{upgrade.energyImpact} pts</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setExpanded(!expanded)}
                className="h-8 w-8 p-0"
              >
                {expanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {expanded && (
            <div className="mt-4 space-y-3 border-t pt-4">
              <p className="text-sm text-muted-foreground">{upgrade.description}</p>
              
              {contractor && (
                <div className="text-sm">
                  <span className="text-muted-foreground">Contractor: </span>
                  <span className="font-medium">{contractor.name}</span>
                </div>
              )}

              {upgrade.documents.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Documents:</p>
                  <div className="flex flex-wrap gap-2">
                    {upgrade.documents.map((doc) => (
                      <Badge
                        key={doc.id}
                        variant="outline"
                        className="gap-1 cursor-pointer hover:bg-accent"
                      >
                        <FileText className="h-3 w-3" />
                        {doc.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export function UpgradeTimeline({ upgrades }: UpgradeTimelineProps) {
  if (upgrades.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <Wrench className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>No upgrades recorded yet.</p>
        <p className="text-sm">Add your first upgrade to start tracking.</p>
      </div>
    )
  }

  return (
    <div className="space-y-0">
      {upgrades.map((upgrade) => (
        <UpgradeItem key={upgrade.id} upgrade={upgrade} />
      ))}
    </div>
  )
}
