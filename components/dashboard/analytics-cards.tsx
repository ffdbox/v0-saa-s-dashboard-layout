"use client"

import { Button } from "@/components/ui/button"
import { ArrowUpRight, ArrowDownRight, HardDrive, Eye, Download, Users, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const stats = [
  {
    name: "Storage Used",
    value: "48.2 GB",
    subtext: "of 100 GB",
    change: "+12%",
    trend: "up",
    icon: HardDrive,
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    glowColor: "shadow-blue-500/20",
    borderGlow: "before:bg-gradient-to-r before:from-blue-500 before:to-cyan-500",
    cta: "Upgrade",
  },
  {
    name: "Total Views",
    value: "24.8K",
    subtext: "this month",
    change: "+8.3%",
    trend: "up",
    icon: Eye,
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    glowColor: "shadow-emerald-500/20",
    borderGlow: "before:bg-gradient-to-r before:from-emerald-500 before:to-teal-500",
    cta: "View Stats",
  },
  {
    name: "Downloads",
    value: "1,247",
    subtext: "this month",
    change: "-2.1%",
    trend: "down",
    icon: Download,
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    glowColor: "shadow-violet-500/20",
    borderGlow: "before:bg-gradient-to-r before:from-violet-500 before:to-purple-500",
    cta: "Export",
  },
  {
    name: "Team Members",
    value: "12",
    subtext: "active users",
    change: "+2",
    trend: "up",
    icon: Users,
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    glowColor: "shadow-amber-500/20",
    borderGlow: "before:bg-gradient-to-r before:from-amber-500 before:to-orange-500",
    cta: "Invite",
  },
]

export function AnalyticsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.name}
          className={cn(
            "relative rounded-xl p-[1px] overflow-hidden",
            "before:absolute before:inset-0 before:rounded-xl before:p-[1px]",
            "before:opacity-60 hover:before:opacity-100 before:transition-opacity",
            stat.borderGlow,
            "shadow-lg",
            stat.glowColor
          )}
        >
          <div className={cn(
            "relative rounded-xl bg-gradient-to-br p-3 h-full",
            stat.gradient,
            "bg-card"
          )}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <stat.icon className="size-4 text-muted-foreground" />
                <p className="text-xs font-medium text-muted-foreground">{stat.name}</p>
              </div>
              <div
                className={cn(
                  "flex items-center gap-0.5 text-xs font-medium",
                  stat.trend === "up" ? "text-emerald-400" : "text-rose-400"
                )}
              >
                {stat.change}
                {stat.trend === "up" ? (
                  <ArrowUpRight className="size-3" />
                ) : (
                  <ArrowDownRight className="size-3" />
                )}
              </div>
            </div>
            <div className="mt-2 flex items-end justify-between">
              <div>
                <p className="text-xl font-bold tracking-tight text-card-foreground">
                  {stat.value}
                </p>
                <p className="text-[10px] text-muted-foreground">{stat.subtext}</p>
              </div>
              <Button 
                size="sm" 
                variant="secondary"
                className="h-7 rounded-full px-3 text-xs font-medium bg-foreground/10 hover:bg-foreground/20 text-foreground"
              >
                {stat.cta}
                <ArrowRight className="ml-1 size-3" />
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
