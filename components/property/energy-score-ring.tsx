"use client"

import { getEnergyRating } from "@/lib/utils"

interface EnergyScoreRingProps {
  score: number
  size?: "sm" | "md" | "lg"
  showLabel?: boolean
}

export function EnergyScoreRing({ score, size = "md", showLabel = true }: EnergyScoreRingProps) {
  const { rating } = getEnergyRating(score)
  
  const sizeConfig = {
    sm: { width: 48, stroke: 4, fontSize: "text-sm", labelSize: "text-xs" },
    md: { width: 80, stroke: 6, fontSize: "text-2xl", labelSize: "text-xs" },
    lg: { width: 120, stroke: 8, fontSize: "text-4xl", labelSize: "text-sm" },
  }
  
  const config = sizeConfig[size]
  const radius = (config.width - config.stroke) / 2
  const circumference = 2 * Math.PI * radius
  const progress = (score / 100) * circumference
  const offset = circumference - progress

  const getStrokeColor = () => {
    if (score >= 90) return "stroke-energy-a"
    if (score >= 75) return "stroke-energy-b"
    if (score >= 60) return "stroke-energy-c"
    if (score >= 45) return "stroke-energy-d"
    if (score >= 30) return "stroke-energy-e"
    if (score >= 15) return "stroke-energy-f"
    return "stroke-energy-g"
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: config.width, height: config.width }}>
        <svg
          className="-rotate-90 transform"
          width={config.width}
          height={config.width}
        >
          <circle
            cx={config.width / 2}
            cy={config.width / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={config.stroke}
            className="text-muted"
          />
          <circle
            cx={config.width / 2}
            cy={config.width / 2}
            r={radius}
            fill="none"
            strokeWidth={config.stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={getStrokeColor()}
            style={{ transition: "stroke-dashoffset 0.5s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-bold ${config.fontSize}`}>{rating}</span>
        </div>
      </div>
      {showLabel && (
        <span className={`text-muted-foreground ${config.labelSize}`}>
          {score}/100
        </span>
      )}
    </div>
  )
}
