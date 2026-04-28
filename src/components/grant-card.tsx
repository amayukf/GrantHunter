"use client"
import { useEffect, useState } from "react"
import type { Grant } from "@/lib/types"

const SCORE_DIMS = [
  { label: "Sector Fit", pct: (s: number) => Math.min(100, s + 3) },
  { label: "Geography",  pct: (s: number) => Math.min(100, s - 5) },
  { label: "Org Size",   pct: (s: number) => Math.min(100, s + 7) },
  { label: "Funding",    pct: (s: number) => Math.min(100, s - 2) },
  { label: "Deadline",   pct: (s: number) => Math.min(100, s + 1) },
]

export function GrantCard({
  grant, isSelected, onSelect, onGenerateOutline,
}: {
  grant: Grant; isSelected: boolean; onSelect: () => void; onGenerateOutline: () => void
}) {
  const [score, setScore] = useState(0)
  const [barsVisible, setBarsVisible] = useState(false)

  useEffect(() => {
    const steps = 40
    const inc = grant.matchScore / steps
    let cur = 0
    const t = setInterval(() => {
      cur += inc
      if (cur >= grant.matchScore) { setScore(grant.matchScore); clearInterval(t) }
      else setScore(Math.floor(cur))
    }, 25)
    const bt = setTimeout(() => setBarsVisible(true), 600)
    return () => { clearInterval(t); clearTimeout(bt) }
  }, [grant.matchScore])

  const scoreBadge =
    grant.matchScore >= 85
      ? "bg-[#00d4aa]/20 text-[#00d4aa] shadow-[0_0_12px_rgba(0,212,170,0.3)]"
      : grant.matchScore >= 70
      ? "bg-[#F59E0B]/20 text-[#F59E0B] shadow-[0_0_12px_rgba(245,158,11,0.3)]"
      : "bg-[#EF4444]/20 text-[#EF4444]"

  const isUrgent = grant.daysLeft < 21

  return (
    <div
      onClick={onSelect}
      className={`relative p-6 cursor-pointer rounded-xl border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl ${
        isSelected
          ? "border-l-4 border-l-[#00d4aa] border-[rgba(0,212,170,0.3)] bg-[rgba(0,212,170,0.04)]"
          : "border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.05)]"
      }`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-white truncate">{grant.grantName}</h3>
          <p className="text-sm text-[#F59E0B] font-medium">{grant.funder}</p>
        </div>
        <div className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-bold ${scoreBadge}`}>
          {score}% MATCH
        </div>
      </div>

      {/* Award + Deadline */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-4">
        <span className="text-lg font-bold text-[#F59E0B]">💰 {grant.awardRange}</span>
        <div className="flex items-center gap-2">
          <span className="text-sm text-[rgba(255,255,255,0.6)]">📅 {grant.deadline}</span>
          {isUrgent && (
            <span className="flex items-center gap-1.5 px-2 py-0.5 text-xs font-semibold text-[#EF4444] bg-[#EF4444]/10 border border-[#EF4444]/20 rounded-full">
              <span className="w-1.5 h-1.5 bg-[#EF4444] rounded-full animate-pulse" />
              {grant.daysLeft}D LEFT
            </span>
          )}
        </div>
      </div>

      {/* Match reason */}
      <p className="text-sm text-[rgba(255,255,255,0.5)] mb-5 line-clamp-2">{grant.matchReason}</p>

      {/* Score bars */}
      <div className="flex flex-col gap-2 mb-5">
        {SCORE_DIMS.map((dim) => {
          const pct = dim.pct(grant.matchScore)
          return (
            <div key={dim.label} className="flex items-center gap-3">
              <span className="text-xs text-[rgba(255,255,255,0.4)] w-20 shrink-0">{dim.label}</span>
              <div className="flex-1 h-1.5 bg-[rgba(255,255,255,0.08)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#F59E0B] to-[#8B5CF6] rounded-full transition-all duration-1000 ease-out"
                  style={{ width: barsVisible ? `${pct}%` : "0%" }}
                />
              </div>
              <span className="text-xs text-[rgba(255,255,255,0.3)] w-8 text-right">{pct}%</span>
            </div>
          )
        })}
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          onClick={(e) => { e.stopPropagation(); onGenerateOutline() }}
          className="flex-1 py-2.5 text-sm font-semibold text-[#08080F] bg-[#F59E0B] rounded-lg hover:bg-[#F59E0B]/90 hover:shadow-[0_0_20px_rgba(245,158,11,0.35)] transition-all duration-200"
        >
          Generate Outline
        </button>
        <a
          href={grant.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="px-4 py-2.5 text-sm text-white border border-[rgba(255,255,255,0.15)] rounded-lg hover:bg-[rgba(255,255,255,0.06)] transition-all duration-200"
        >
          View Grant →
        </a>
      </div>
    </div>
  )
}
