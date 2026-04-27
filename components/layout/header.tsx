import Link from "next/link"
import { Home, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Home className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-semibold tracking-tight">Home Passport</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4" />
            Add Property
          </Button>
        </nav>
      </div>
    </header>
  )
}
