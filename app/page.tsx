"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PerformanceMetrics } from "@/components/performance-metrics"
import { KernelStats } from "@/components/kernel-stats"
import { MemoryUsage } from "@/components/memory-usage"
import { ImageProcessing } from "@/components/image-processing"
import { Activity, Cpu, HardDrive, ImageIcon, Zap } from "lucide-react"

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState("12h")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Zap className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">GPU Pipeline Monitor</h1>
                <p className="text-sm text-muted-foreground">NVIDIA H100 Performance Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
              >
                <option value="1h">Last 1 hour</option>
                <option value="12h">Last 12 hours</option>
                <option value="24h">Last 24 hours</option>
                <option value="7d">Last 7 days</option>
              </select>
              <Button variant="outline" size="sm">
                Export Data
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-6">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-muted">
            <TabsTrigger value="overview" className="gap-2">
              <Activity className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="kernels" className="gap-2">
              <Cpu className="h-4 w-4" />
              Kernel Stats
            </TabsTrigger>
            <TabsTrigger value="memory" className="gap-2">
              <HardDrive className="h-4 w-4" />
              Memory
            </TabsTrigger>
            <TabsTrigger value="processing" className="gap-2">
              <ImageIcon className="h-4 w-4" />
              Image Processing
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <PerformanceMetrics timeRange={timeRange} />
          </TabsContent>

          <TabsContent value="kernels" className="space-y-6">
            <KernelStats />
          </TabsContent>

          <TabsContent value="memory" className="space-y-6">
            <MemoryUsage timeRange={timeRange} />
          </TabsContent>

          <TabsContent value="processing" className="space-y-6">
            <ImageProcessing />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
