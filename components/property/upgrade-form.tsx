"use client"

import { useState } from "react"
import { Plus, Upload } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { CATEGORY_LABELS, type UpgradeCategory } from "@/lib/types"
import { contractors } from "@/lib/mock-data"

const categories = Object.entries(CATEGORY_LABELS) as [UpgradeCategory, string][]

interface AddUpgradeDialogProps {
  propertyId: string
  trigger?: React.ReactNode
}

export function AddUpgradeDialog({ propertyId, trigger }: AddUpgradeDialogProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    category: "" as UpgradeCategory | "",
    title: "",
    description: "",
    date: "",
    cost: "",
    energyImpact: "",
    contractorId: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would save to the database
    console.log("Form submitted:", { propertyId, ...formData })
    setOpen(false)
    setFormData({
      category: "",
      title: "",
      description: "",
      date: "",
      cost: "",
      energyImpact: "",
      contractorId: "",
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Upgrade
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Upgrade</DialogTitle>
          <DialogDescription>
            Record a home improvement or energy upgrade for this property.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select
              id="category"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value as UpgradeCategory })
              }
              required
            >
              <option value="">Select a category</option>
              {categories.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="e.g., Attic Insulation Upgrade"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe the work that was done..."
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date Completed</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cost">Cost (EUR)</Label>
              <Input
                id="cost"
                type="number"
                placeholder="0"
                min="0"
                value={formData.cost}
                onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="energyImpact">Energy Impact (pts)</Label>
              <Input
                id="energyImpact"
                type="number"
                placeholder="0"
                min="0"
                max="50"
                value={formData.energyImpact}
                onChange={(e) =>
                  setFormData({ ...formData, energyImpact: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contractor">Contractor</Label>
              <Select
                id="contractor"
                value={formData.contractorId}
                onChange={(e) =>
                  setFormData({ ...formData, contractorId: e.target.value })
                }
              >
                <option value="">None / DIY</option>
                {contractors.map((contractor) => (
                  <option key={contractor.id} value={contractor.id}>
                    {contractor.name}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Documents</Label>
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-lg cursor-pointer bg-muted/30 hover:bg-muted/50 border-border transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="h-6 w-6 mb-2 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">
                    Click to upload receipts, warranties, etc.
                  </p>
                </div>
                <input type="file" className="hidden" multiple />
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Save Upgrade
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
