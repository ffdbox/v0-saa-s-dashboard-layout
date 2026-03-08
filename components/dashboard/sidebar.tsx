"use client"

import { cn } from "@/lib/utils"
import { 
  LayoutGrid, 
  FolderOpen, 
  Image, 
  Video, 
  FileText, 
  Settings, 
  HelpCircle,
  ChevronDown,
  Plus,
  Search,
  Bell
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const navigation = [
  { name: "All Assets", icon: LayoutGrid, count: 2847 },
  { name: "Projects", icon: FolderOpen, count: 12 },
  { name: "Images", icon: Image, count: 1532 },
  { name: "Videos", icon: Video, count: 248 },
  { name: "Documents", icon: FileText, count: 1067 },
]

const teams = [
  { name: "Design", color: "bg-chart-1" },
  { name: "Marketing", color: "bg-chart-2" },
  { name: "Engineering", color: "bg-chart-3" },
]

interface SidebarProps {
  activeItem: string
  onItemClick: (item: string) => void
}

export function Sidebar({ activeItem, onItemClick }: SidebarProps) {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-border bg-sidebar">
      {/* Header */}
      <div className="flex h-14 items-center justify-between border-b border-border px-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 gap-2 px-2 text-sidebar-foreground hover:bg-sidebar-accent">
              <div className="flex size-6 items-center justify-center rounded bg-primary text-xs font-semibold text-primary-foreground">
                A
              </div>
              <span className="font-medium">AssetVault</span>
              <ChevronDown className="size-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuItem>Workspace settings</DropdownMenuItem>
            <DropdownMenuItem>Invite members</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Switch workspace</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-sm" className="text-muted-foreground hover:text-sidebar-foreground">
            <Search className="size-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" className="text-muted-foreground hover:text-sidebar-foreground">
            <Bell className="size-4" />
          </Button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-3 py-3">
        <Button variant="outline" className="w-full justify-start gap-2 border-dashed border-border text-muted-foreground hover:border-primary hover:text-sidebar-foreground">
          <Plus className="size-4" />
          New Asset
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        <div className="py-2">
          <p className="mb-2 px-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Library
          </p>
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => onItemClick(item.name)}
              className={cn(
                "flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm transition-colors",
                activeItem === item.name
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <span className="flex items-center gap-2">
                <item.icon className="size-4" />
                {item.name}
              </span>
              <span className="text-xs text-muted-foreground">{item.count}</span>
            </button>
          ))}
        </div>

        <div className="py-2">
          <p className="mb-2 px-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Teams
          </p>
          {teams.map((team) => (
            <button
              key={team.name}
              onClick={() => onItemClick(team.name)}
              className={cn(
                "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors",
                activeItem === team.name
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <span className={cn("size-2 rounded-full", team.color)} />
              {team.name}
            </button>
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-3">
        <div className="mb-2 space-y-1">
          <button className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-foreground">
            <Settings className="size-4" />
            Settings
          </button>
          <button className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-foreground">
            <HelpCircle className="size-4" />
            Help & Support
          </button>
        </div>
        
        <div className="flex items-center gap-2 rounded-md px-2 py-1.5">
          <Avatar className="size-7">
            <AvatarImage src="/placeholder-user.jpg" />
            <AvatarFallback className="bg-primary/20 text-xs text-primary">JD</AvatarFallback>
          </Avatar>
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-medium text-sidebar-foreground">Jane Doe</p>
            <p className="truncate text-xs text-muted-foreground">jane@company.com</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
