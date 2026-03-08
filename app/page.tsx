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
            <div className="mb-6">
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                {activeItem}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Manage and organize your digital assets
              </p>
            </div>

            {/* Analytics Cards */}
            <div className="mb-8">
              <AnalyticsCards />
            </div>

            {/* Search & Filters */}
            <div className="mb-6">
              <SearchFilters
                onUploadClick={() => setUploadModalOpen(true)}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
              />
            </div>

            {/* Asset Grid */}
            <AssetGrid viewMode={viewMode} />
          </div>
        </ScrollArea>
      </main>

      {/* Upload Modal */}
      <UploadModal open={uploadModalOpen} onOpenChange={setUploadModalOpen} />
    </div>
  )
}
