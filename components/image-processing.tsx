"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Play, Pause, RotateCcw } from "lucide-react"
import { useState } from "react"

const processingStages = [
  {
    name: "Input",
    description: "Original image loaded",
    time: "0.00ms",
    status: "complete",
  },
  {
    name: "Grayscale",
    description: "Color to grayscale conversion",
    time: "0.12ms",
    status: "complete",
  },
  {
    name: "Gaussian Blur",
    description: "5x5 kernel smoothing",
    time: "0.28ms",
    status: "complete",
  },
  {
    name: "Sobel Edge",
    description: "Edge detection filter",
    time: "0.18ms",
    status: "complete",
  },
  {
    name: "Histogram",
    description: "Intensity distribution",
    time: "0.45ms",
    status: "processing",
  },
  {
    name: "Output",
    description: "Final processed image",
    time: "—",
    status: "pending",
  },
]

const batchStats = [
  { label: "Images Processed", value: "1,247,893" },
  { label: "Current Batch", value: "256" },
  { label: "Queue Depth", value: "1,024" },
  { label: "Error Rate", value: "0.02%" },
]

export function ImageProcessing() {
  const [isProcessing, setIsProcessing] = useState(true)

  return (
    <div className="space-y-6">
      {/* Batch Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        {batchStats.map((stat) => (
          <Card key={stat.label} className="p-6">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-2 text-2xl font-semibold text-foreground">{stat.value}</p>
          </Card>
        ))}
      </div>

      {/* Processing Pipeline */}
      <Card className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Processing Pipeline</h3>
            <p className="text-sm text-muted-foreground">Real-time image processing stages</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsProcessing(!isProcessing)}>
              {isProcessing ? (
                <>
                  <Pause className="mr-2 h-4 w-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Resume
                </>
              )}
            </Button>
            <Button variant="outline" size="sm">
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          {processingStages.map((stage, index) => (
            <div key={stage.name} className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-border bg-muted text-sm font-medium text-foreground">
                {index + 1}
              </div>
              <div className="flex-1 rounded-lg border border-border bg-card p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h4 className="font-medium text-foreground">{stage.name}</h4>
                      <Badge
                        variant={
                          stage.status === "complete"
                            ? "default"
                            : stage.status === "processing"
                              ? "secondary"
                              : "outline"
                        }
                        className={
                          stage.status === "complete"
                            ? "bg-chart-2/10 text-chart-2"
                            : stage.status === "processing"
                              ? "bg-chart-1/10 text-chart-1"
                              : ""
                        }
                      >
                        {stage.status === "complete"
                          ? "Complete"
                          : stage.status === "processing"
                            ? "Processing"
                            : "Pending"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{stage.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-mono text-foreground">{stage.time}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-lg border border-border bg-muted/30 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Total Pipeline Time</p>
              <p className="text-sm text-muted-foreground">End-to-end processing latency</p>
            </div>
            <p className="text-2xl font-semibold text-foreground">1.03ms</p>
          </div>
        </div>
      </Card>

      {/* Sample Images Grid */}
      <Card className="p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Recent Processed Images</h3>
        <div className="grid gap-4 md:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-square overflow-hidden rounded-lg border border-border bg-muted">
              <img
                src={`/processed-image-.jpg?height=200&width=200&query=processed-image-${i + 1}`}
                alt={`Processed ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
