import {
  FileText,
  Receipt,
  Shield,
  Award,
  FileCheck,
  File,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { Document } from "@/lib/types"
import { formatDate } from "@/lib/utils"

const typeIcons = {
  receipt: Receipt,
  warranty: Shield,
  certificate: Award,
  permit: FileCheck,
  other: File,
}

const typeLabels = {
  receipt: "Receipt",
  warranty: "Warranty",
  certificate: "Certificate",
  permit: "Permit",
  other: "Document",
}

interface DocumentGridProps {
  documents: Document[]
}

export function DocumentGrid({ documents }: DocumentGridProps) {
  if (documents.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>No documents uploaded yet.</p>
        <p className="text-sm">Upload receipts, warranties, and certificates.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {documents.map((doc) => {
        const Icon = typeIcons[doc.type]
        return (
          <Card
            key={doc.id}
            className="cursor-pointer transition-all hover:shadow-md hover:border-primary/20"
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium truncate">{doc.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {typeLabels[doc.type]}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDate(doc.uploadDate)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
