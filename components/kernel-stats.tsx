"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, AlertCircle, Clock } from "lucide-react"

const kernels = [
  {
    name: "grayscaleKernel",
    status: "optimal",
    occupancy: 94.2,
    registers: 32,
    sharedMem: "8 KB",
    avgTime: "0.12ms",
    throughput: "8,333 img/s",
    optimization: "Coalesced memory access",
  },
  {
    name: "gaussianBlurKernel",
    status: "optimal",
    occupancy: 91.8,
    registers: 48,
    sharedMem: "16 KB",
    avgTime: "0.28ms",
    throughput: "3,571 img/s",
    optimization: "Shared memory tiling",
  },
  {
    name: "sobelEdgeKernel",
    status: "optimal",
    occupancy: 89.5,
    registers: 40,
    sharedMem: "12 KB",
    avgTime: "0.18ms",
    throughput: "5,556 img/s",
    optimization: "Texture memory caching",
  },
  {
    name: "histogramKernel",
    status: "warning",
    occupancy: 76.3,
    registers: 64,
    sharedMem: "32 KB",
    avgTime: "0.45ms",
    throughput: "2,222 img/s",
    optimization: "Atomic operations",
  },
  {
    name: "resizeKernel",
    status: "optimal",
    occupancy: 92.1,
    registers: 36,
    sharedMem: "10 KB",
    avgTime: "0.15ms",
    throughput: "6,667 img/s",
    optimization: "Bilinear interpolation",
  },
]

export function KernelStats() {
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-chart-2/10 p-2">
              <CheckCircle2 className="h-5 w-5 text-chart-2" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Optimal Kernels</p>
              <p className="text-2xl font-semibold text-foreground">4/5</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-chart-4/10 p-2">
              <AlertCircle className="h-5 w-5 text-chart-4" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Needs Optimization</p>
              <p className="text-2xl font-semibold text-foreground">1</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-chart-1/10 p-2">
              <Clock className="h-5 w-5 text-chart-1" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg Execution Time</p>
              <p className="text-2xl font-semibold text-foreground">0.24ms</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Kernel Details Table */}
      <Card className="overflow-hidden">
        <div className="border-b border-border bg-muted/50 px-6 py-4">
          <h3 className="text-lg font-semibold text-foreground">Kernel Performance Details</h3>
          <p className="text-sm text-muted-foreground">Real-time execution metrics and resource usage</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border bg-muted/30">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Kernel Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Occupancy</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Resources</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Performance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground">Optimization</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {kernels.map((kernel) => (
                <tr key={kernel.name} className="hover:bg-muted/30">
                  <td className="px-6 py-4">
                    <code className="text-sm font-mono text-foreground">{kernel.name}</code>
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={kernel.status === "optimal" ? "default" : "secondary"}
                      className={
                        kernel.status === "optimal"
                          ? "bg-chart-2/10 text-chart-2 hover:bg-chart-2/20"
                          : "bg-chart-4/10 text-chart-4 hover:bg-chart-4/20"
                      }
                    >
                      {kernel.status === "optimal" ? "Optimal" : "Warning"}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-foreground">{kernel.occupancy}%</span>
                      </div>
                      <Progress value={kernel.occupancy} className="h-1.5" />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1 text-sm">
                      <div className="text-foreground">
                        <span className="text-muted-foreground">Regs:</span> {kernel.registers}
                      </div>
                      <div className="text-foreground">
                        <span className="text-muted-foreground">Shared:</span> {kernel.sharedMem}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1 text-sm">
                      <div className="text-foreground">
                        <span className="text-muted-foreground">Time:</span> {kernel.avgTime}
                      </div>
                      <div className="text-foreground">
                        <span className="text-muted-foreground">Rate:</span> {kernel.throughput}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-muted-foreground">{kernel.optimization}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
