"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { AnalyticsCards } from "@/components/dashboard/analytics-cards"
import { SearchFilters } from "@/components/dashboard/search-filters"
import { AssetGrid } from "@/components/dashboard/asset-grid"
import { UploadModal } from "@/components/dashboard/upload-modal"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function DashboardPage() {
  const [activeItem, setActiveItem] = useState("All Assets")
  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="w-64 p-0 bg-sidebar border-border" showCloseButton={false}>
          <Sidebar activeItem={activeItem} onItemClick={(item) => {
            setActiveItem(item)
            setMobileMenuOpen(false)
          }} />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <main className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="flex h-14 items-center gap-4 border-b border-border bg-background px-4 lg:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
          </Sheet>
          <div className="flex size-6 items-center justify-center rounded bg-primary text-xs font-semibold text-primary-foreground">
            A
          </div>
          <span className="font-medium text-foreground">AssetVault</span>
        </header>

        <ScrollArea className="flex-1">
          <div className="p-6 lg:p-8">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="font-[var(--font-heading)] text-4xl md:text-5xl font-bold uppercase tracking-wide text-foreground">
                {activeItem}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Manage and organize your digital assets
              </p>
            </div>

            {/* Analytics Cards */}
            <div className="mb-8">
              <AnalyticsCards />
            </div>

            {/* All Resources Section */}
            <section className="rounded-xl border border-border bg-card/50 p-4 md:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-[var(--font-heading)] text-2xl font-semibold uppercase tracking-wide text-foreground">
                  All Resources
                </h2>
                <span className="text-sm text-muted-foreground">14 items</span>
              </div>
              
              {/* Search & Filters */}
              <div className="mb-4">
                <SearchFilters
                  onUploadClick={() => setUploadModalOpen(true)}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                />
              </div>

              {/* Scrollable Asset Grid */}
              <div className="max-h-[600px] overflow-y-auto pr-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-border">
                <AssetGrid viewMode={viewMode} />
              </div>
            </section>
          </div>
        </ScrollArea>
      </main>

      {/* Upload Modal */}
      <UploadModal open={uploadModalOpen} onOpenChange={setUploadModalOpen} />
    </div>
  )
}
