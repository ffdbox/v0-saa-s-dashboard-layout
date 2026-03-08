"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownRight, HardDrive, Eye, Download, Users } from "lucide-react"
import { cn } from "@/lib/utils"

const stats = [
  {
    name: "Storage Used",
    value: "48.2 GB",
    subtext: "of 100 GB",
    change: "+12%",
    trend: "up",
    icon: HardDrive,
  },
  {
    name: "Total Views",
    value: "24.8K",
    subtext: "this month",
    change: "+8.3%",
    trend: "up",
    icon: Eye,
  },
  {
    name: "Downloads",
    value: "1,247",
    subtext: "this month",
    change: "-2.1%",
    trend: "down",
    icon: Download,
  },
  {
    name: "Team Members",
    value: "12",
    subtext: "active users",
    change: "+2",
    trend: "up",
    icon: Users,
  },
]

export function AnalyticsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.name} className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="rounded-md bg-secondary p-2">
                <stat.icon className="size-4 text-muted-foreground" />
              </div>
              <div
                className={cn(
                  "flex items-center gap-0.5 text-xs font-medium",
                  stat.trend === "up" ? "text-chart-2" : "text-destructive"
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
            <div className="mt-3">
              <p className="text-2xl font-semibold tracking-tight text-card-foreground">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground">{stat.subtext}</p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{stat.name}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
