"use client"

import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { HardDrive, Database, Zap, TrendingUp } from "lucide-react"

interface MemoryUsageProps {
  timeRange: string
}

const generateMemoryData = (points: number) => {
  return Array.from({ length: points }, (_, i) => ({
    time: `${Math.floor((points - i) / 6)}h`,
    global: 45 + Math.random() * 15,
    shared: 12 + Math.random() * 8,
    texture: 8 + Math.random() * 4,
  }))
}

export function MemoryUsage({ timeRange }: MemoryUsageProps) {
  const data = generateMemoryData(48)

  const memoryStats = [
    {
      name: "Global Memory",
      used: "52.3 GB",
      total: "80 GB",
      percentage: 65.4,
      icon: HardDrive,
      color: "chart-1",
    },
    {
      name: "Shared Memory",
      used: "14.2 MB",
      total: "48 MB",
      percentage: 29.6,
      icon: Database,
      color: "chart-2",
    },
    {
      name: "Texture Cache",
      used: "9.8 MB",
      total: "16 MB",
      percentage: 61.3,
      icon: Zap,
      color: "chart-3",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Memory Overview Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {memoryStats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.name} className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{stat.name}</p>
                  <p className="text-2xl font-semibold text-foreground">{stat.used}</p>
                  <p className="text-xs text-muted-foreground">of {stat.total}</p>
                </div>
                <div className={`rounded-lg bg-${stat.color}/10 p-2`}>
                  <Icon className={`h-5 w-5 text-${stat.color}`} />
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Usage</span>
                  <span className="font-medium text-foreground">{stat.percentage}%</span>
                </div>
                <Progress value={stat.percentage} className="h-2" />
              </div>
            </Card>
          )
        })}
      </div>

      {/* Memory Bandwidth */}
      <Card className="p-6">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Memory Bandwidth Utilization</h3>
            <p className="text-sm text-muted-foreground">Real-time memory transfer rates</p>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-chart-2/10 px-3 py-1.5">
            <TrendingUp className="h-4 w-4 text-chart-2" />
            <span className="text-sm font-medium text-chart-2">3.2 TB/s peak</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data}>
            <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              label={{ value: "GB/s", angle: -90, position: "insideLeft" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
            />
            <Line
              type="monotone"
              dataKey="global"
              stroke="hsl(var(--chart-1))"
              strokeWidth={2}
              dot={false}
              name="Global"
            />
            <Line
              type="monotone"
              dataKey="shared"
              stroke="hsl(var(--chart-2))"
              strokeWidth={2}
              dot={false}
              name="Shared"
            />
            <Line
              type="monotone"
              dataKey="texture"
              stroke="hsl(var(--chart-3))"
              strokeWidth={2}
              dot={false}
              name="Texture"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Memory Optimization Tips */}
      <Card className="p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Memory Optimization Status</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-4">
            <div className="rounded-full bg-chart-2 p-1">
              <div className="h-2 w-2 rounded-full bg-background" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Coalesced Memory Access</p>
              <p className="text-sm text-muted-foreground">All kernels using optimal memory access patterns</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-4">
            <div className="rounded-full bg-chart-2 p-1">
              <div className="h-2 w-2 rounded-full bg-background" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Shared Memory Utilization</p>
              <p className="text-sm text-muted-foreground">Efficient use of shared memory for data reuse</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-4">
            <div className="rounded-full bg-chart-4 p-1">
              <div className="h-2 w-2 rounded-full bg-background" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Bank Conflicts Detected</p>
              <p className="text-sm text-muted-foreground">Consider padding shared memory arrays in histogramKernel</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
