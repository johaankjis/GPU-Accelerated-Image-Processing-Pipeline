"use client"

import { Card } from "@/components/ui/card"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts"
import { ArrowUp, ArrowDown, Activity, Gauge, Zap, Clock } from "lucide-react"

interface PerformanceMetricsProps {
  timeRange: string
}

// Mock data generation
const generateTimeSeriesData = (points: number) => {
  return Array.from({ length: points }, (_, i) => ({
    time: `${Math.floor((points - i) / 6)}h`,
    speedup: 45 + Math.random() * 10,
    occupancy: 85 + Math.random() * 10,
    throughput: 1200 + Math.random() * 300,
  }))
}

export function PerformanceMetrics({ timeRange }: PerformanceMetricsProps) {
  const data = generateTimeSeriesData(48)

  const metrics = [
    {
      title: "Average Speedup",
      value: "48.2x",
      change: "+12.5%",
      trend: "up",
      icon: Zap,
      description: "vs CPU baseline",
    },
    {
      title: "GPU Occupancy",
      value: "89.4%",
      change: "+3.2%",
      trend: "up",
      icon: Gauge,
      description: "SM utilization",
    },
    {
      title: "Throughput",
      value: "1,342",
      change: "-2.1%",
      trend: "down",
      icon: Activity,
      description: "images/second",
    },
    {
      title: "Avg Latency",
      value: "0.74ms",
      change: "-8.3%",
      trend: "up",
      icon: Clock,
      description: "per image",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Key Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <Card key={metric.title} className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{metric.title}</p>
                  <p className="text-3xl font-semibold text-foreground">{metric.value}</p>
                  <p className="text-xs text-muted-foreground">{metric.description}</p>
                </div>
                <div className="rounded-lg bg-primary/10 p-2">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-sm">
                {metric.trend === "up" ? (
                  <ArrowUp className="h-4 w-4 text-chart-2" />
                ) : (
                  <ArrowDown className="h-4 w-4 text-destructive" />
                )}
                <span className={metric.trend === "up" ? "text-chart-2" : "text-destructive"}>{metric.change}</span>
                <span className="text-muted-foreground">vs last period</span>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Performance Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-foreground">Speedup Over Time</h3>
            <p className="text-sm text-muted-foreground">GPU vs CPU performance ratio</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={data}>
              <defs>
                <linearGradient id="gridGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--border))" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="hsl(var(--border))" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.3} />
              <XAxis
                dataKey="time"
                stroke="hsl(var(--foreground))"
                strokeOpacity={0.5}
                fontSize={12}
                tickLine={false}
                axisLine={{ stroke: "hsl(var(--border))", strokeOpacity: 0.5 }}
              />
              <YAxis
                stroke="hsl(var(--foreground))"
                strokeOpacity={0.5}
                fontSize={12}
                tickLine={false}
                axisLine={{ stroke: "hsl(var(--border))", strokeOpacity: 0.5 }}
                domain={[40, 60]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  color: "hsl(var(--foreground))",
                }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Line
                type="linear"
                dataKey="speedup"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--chart-1))", r: 3 }}
                activeDot={{ r: 6, fill: "hsl(var(--chart-1))" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-foreground">GPU Occupancy</h3>
            <p className="text-sm text-muted-foreground">Streaming multiprocessor utilization</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={data}>
              <defs>
                <linearGradient id="gridGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--border))" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="hsl(var(--border))" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.3} />
              <XAxis
                dataKey="time"
                stroke="hsl(var(--foreground))"
                strokeOpacity={0.5}
                fontSize={12}
                tickLine={false}
                axisLine={{ stroke: "hsl(var(--border))", strokeOpacity: 0.5 }}
              />
              <YAxis
                stroke="hsl(var(--foreground))"
                strokeOpacity={0.5}
                fontSize={12}
                tickLine={false}
                axisLine={{ stroke: "hsl(var(--border))", strokeOpacity: 0.5 }}
                domain={[80, 100]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  color: "hsl(var(--foreground))",
                }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Line
                type="linear"
                dataKey="occupancy"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--chart-2))", r: 3 }}
                activeDot={{ r: 6, fill: "hsl(var(--chart-2))" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Throughput Chart */}
      <Card className="p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-foreground">Processing Throughput</h3>
          <p className="text-sm text-muted-foreground">Images processed per second</p>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={data}>
            <defs>
              <linearGradient id="gridGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--border))" stopOpacity="0.3" />
                <stop offset="100%" stopColor="hsl(var(--border))" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.3} />
            <XAxis
              dataKey="time"
              stroke="hsl(var(--foreground))"
              strokeOpacity={0.5}
              fontSize={12}
              tickLine={false}
              axisLine={{ stroke: "hsl(var(--border))", strokeOpacity: 0.5 }}
            />
            <YAxis
              stroke="hsl(var(--foreground))"
              strokeOpacity={0.5}
              fontSize={12}
              tickLine={false}
              axisLine={{ stroke: "hsl(var(--border))", strokeOpacity: 0.5 }}
              domain={[1000, 1600]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                color: "hsl(var(--foreground))",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
            />
            <Line
              type="linear"
              dataKey="throughput"
              stroke="hsl(var(--chart-3))"
              strokeWidth={2}
              dot={{ fill: "hsl(var(--chart-3))", r: 3 }}
              activeDot={{ r: 6, fill: "hsl(var(--chart-3))" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
