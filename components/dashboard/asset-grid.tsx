"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { 
  MoreHorizontal, 
  Download, 
  Share2, 
  Pencil, 
  Trash2,
  Image,
  Video,
  FileText,
  Eye
} from "lucide-react"
import { cn } from "@/lib/utils"

const assets = [
  {
    id: 1,
    name: "Brand Guidelines 2024.pdf",
    type: "document",
    size: "2.4 MB",
    modified: "2 hours ago",
    views: 124,
    thumbnail: null,
    color: "from-chart-1/20 to-chart-1/5",
  },
  {
    id: 2,
    name: "Product Hero Shot.png",
    type: "image",
    size: "8.2 MB",
    modified: "4 hours ago",
    views: 89,
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop",
    color: "from-chart-2/20 to-chart-2/5",
  },
  {
    id: 3,
    name: "Launch Video.mp4",
    type: "video",
    size: "156 MB",
    modified: "Yesterday",
    views: 342,
    thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&h=300&fit=crop",
    color: "from-chart-3/20 to-chart-3/5",
  },
  {
    id: 4,
    name: "Icon Set.svg",
    type: "image",
    size: "128 KB",
    modified: "2 days ago",
    views: 67,
    thumbnail: null,
    color: "from-chart-4/20 to-chart-4/5",
  },
  {
    id: 5,
    name: "Dashboard Mockup.fig",
    type: "image",
    size: "24 MB",
    modified: "3 days ago",
    views: 256,
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
    color: "from-chart-1/20 to-chart-1/5",
  },
  {
    id: 6,
    name: "Onboarding Flow.mp4",
    type: "video",
    size: "84 MB",
    modified: "4 days ago",
    views: 178,
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    color: "from-chart-2/20 to-chart-2/5",
  },
  {
    id: 7,
    name: "Q4 Report.pdf",
    type: "document",
    size: "1.8 MB",
    modified: "1 week ago",
    views: 45,
    thumbnail: null,
    color: "from-chart-3/20 to-chart-3/5",
  },
  {
    id: 8,
    name: "Team Photo.jpg",
    type: "image",
    size: "4.6 MB",
    modified: "1 week ago",
    views: 312,
    thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop",
    color: "from-chart-4/20 to-chart-4/5",
  },
]

const typeIcons = {
  image: Image,
  video: Video,
  document: FileText,
}

interface AssetGridProps {
  viewMode: "grid" | "list"
}

export function AssetGrid({ viewMode }: AssetGridProps) {
  if (viewMode === "list") {
    return (
      <div className="rounded-lg border border-border bg-card">
        <div className="grid grid-cols-[1fr,100px,100px,120px,48px] gap-4 border-b border-border px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          <span>Name</span>
          <span>Size</span>
          <span>Views</span>
          <span>Modified</span>
          <span></span>
        </div>
        {assets.map((asset) => {
          const Icon = typeIcons[asset.type as keyof typeof typeIcons]
          return (
            <div
              key={asset.id}
              className="grid grid-cols-[1fr,100px,100px,120px,48px] items-center gap-4 border-b border-border px-4 py-3 last:border-b-0 hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={cn("flex size-9 items-center justify-center rounded-md bg-gradient-to-br", asset.color)}>
                  <Icon className="size-4 text-muted-foreground" />
                </div>
                <span className="truncate text-sm font-medium text-card-foreground">{asset.name}</span>
              </div>
              <span className="text-sm text-muted-foreground">{asset.size}</span>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Eye className="size-3" />
                {asset.views}
              </span>
              <span className="text-sm text-muted-foreground">{asset.modified}</span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon-sm">
                    <MoreHorizontal className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Download className="mr-2 size-4" />
                    Download
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Share2 className="mr-2 size-4" />
                    Share
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Pencil className="mr-2 size-4" />
                    Rename
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="mr-2 size-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {assets.map((asset) => {
        const Icon = typeIcons[asset.type as keyof typeof typeIcons]
        return (
          <Card
            key={asset.id}
            className="group cursor-pointer overflow-hidden border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
          >
            <div className={cn(
              "relative aspect-[4/3] overflow-hidden bg-gradient-to-br",
              asset.color
            )}>
              {asset.thumbnail ? (
                <img
                  src={asset.thumbnail}
                  alt={asset.name}
                  className="size-full object-cover transition-transform group-hover:scale-105"
                />
              ) : (
                <div className="flex size-full items-center justify-center">
                  <Icon className="size-12 text-muted-foreground/50" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between opacity-0 transition-opacity group-hover:opacity-100">
                <Badge variant="secondary" className="bg-black/50 text-white backdrop-blur-sm">
                  {asset.type}
                </Badge>
                <div className="flex gap-1">
                  <Button size="icon-sm" variant="secondary" className="size-7 bg-black/50 text-white backdrop-blur-sm hover:bg-black/70">
                    <Download className="size-3.5" />
                  </Button>
                  <Button size="icon-sm" variant="secondary" className="size-7 bg-black/50 text-white backdrop-blur-sm hover:bg-black/70">
                    <Share2 className="size-3.5" />
                  </Button>
                </div>
              </div>
            </div>
            <CardContent className="p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-card-foreground">
                    {asset.name}
                  </p>
                  <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{asset.size}</span>
                    <span className="flex items-center gap-1">
                      <Eye className="size-3" />
                      {asset.views}
                    </span>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm" className="shrink-0">
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Download className="mr-2 size-4" />
                      Download
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Share2 className="mr-2 size-4" />
                      Share
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Pencil className="mr-2 size-4" />
                      Rename
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 size-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{asset.modified}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
