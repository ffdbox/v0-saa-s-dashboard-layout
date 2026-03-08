"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, SlidersHorizontal, Grid3X3, List, Plus } from "lucide-react"

interface SearchFiltersProps {
  onUploadClick: () => void
  viewMode: "grid" | "list"
  onViewModeChange: (mode: "grid" | "list") => void
}

export function SearchFilters({ onUploadClick, viewMode, onViewModeChange }: SearchFiltersProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search assets..."
            className="pl-9 bg-secondary border-border focus-visible:ring-primary"
          />
        </div>
        
        <Select defaultValue="all">
          <SelectTrigger className="w-32 border-border bg-secondary">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="image">Images</SelectItem>
            <SelectItem value="video">Videos</SelectItem>
            <SelectItem value="document">Documents</SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="recent">
          <SelectTrigger className="w-36 border-border bg-secondary">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recent">Most Recent</SelectItem>
            <SelectItem value="name">Name</SelectItem>
            <SelectItem value="size">Size</SelectItem>
            <SelectItem value="views">Most Viewed</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" size="icon" className="border-border bg-secondary shrink-0">
          <SlidersHorizontal className="size-4" />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center rounded-md border border-border bg-secondary p-0.5">
          <Button
            variant={viewMode === "grid" ? "secondary" : "ghost"}
            size="icon-sm"
            onClick={() => onViewModeChange("grid")}
            className={viewMode === "grid" ? "bg-muted" : ""}
          >
            <Grid3X3 className="size-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "secondary" : "ghost"}
            size="icon-sm"
            onClick={() => onViewModeChange("list")}
            className={viewMode === "list" ? "bg-muted" : ""}
          >
            <List className="size-4" />
          </Button>
        </div>

        <Button onClick={onUploadClick} className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          <Plus className="size-4" />
          Upload
        </Button>
      </div>
    </div>
  )
}
