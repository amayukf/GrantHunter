"use client"
import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import type { Grant } from "@/lib/types"

const SECTIONS = [
  { key: "problemStatement", icon: "🔍", title: "Problem Statement" },
  { key: "proposedSolution", icon: "💡", title: "Proposed Solution" },
  { key: "ourApproach", icon: "🗺️", title: "Our Approach" },
  { key: "teamQualifications", icon: "👥", title: "Team & Qualifications" },
  { key: "budgetOverview", icon: "💵", title: "Budget Overview" },
  { key: "expectedImpact", icon: "📊", title: "Expected Impact" },
] as const

type SectionKey = typeof SECTIONS[number]["key"]

export function OutlinePanel({ grant }: { grant: Grant | null }) {
  const router = useRouter()
  const [displayed, setDisplayed] = useState<Partial<Record<SectionKey, string>>>({})
  const [copied, setCopied] = useState(false)
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    if (!grant) { setDisplayed({}); return }
    setDisplayed({})
    setIsTyping(true)

    const outline = grant.applicationOutline
    let sectionIdx = 0
    let charIdx = 0

    const type = () => {
      if (sectionIdx >= SECTIONS.length) { setIsTyping(false); return }
      const key = SECTIONS[sectionIdx].key as SectionKey
      const full = (outline as unknown as Record<string, string>)[key] || ""
      if (charIdx < full.length) {
        setDisplayed(prev => ({ ...prev, [key]: full.slice(0, charIdx + 1) }))
        charIdx++
        setTimeout(type, 8)
      } else {
        sectionIdx++; charIdx = 0
        setTimeout(type, 80)
      }
    }
    const t = setTimeout(type, 200)
    return () => clearTimeout(t)
  }, [grant])

  const copyAll = useCallback(() => {
    if (!grant) return
    const text = SECTIONS.map(s =>
      `## ${s.title}\n${(grant.applicationOutline as unknown as Record<string, string>)[s.key]}`
    ).join("\n\n")
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [grant])

  if (!grant) {
    return (
      <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)] rounded-xl p-6 flex flex-col items-center justify-center min-h-[400px] text-center">
        <div className="w-16 h-16 rounded-full bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.2)] flex items-center justify-center mb-4 text-2xl">✍️</div>
        <h3 className="text-white font-semibold mb-2">Application Outline</h3>
        <p className="text-sm text-[rgba(255,255,255,0.4)] max-w-[180px]">Select a grant and click "Generate Outline" to see your tailored draft</p>
      </div>
    )
  }

  return (
    <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)] rounded-xl flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-[rgba(255,255,255,0.07)] bg-[rgba(245,158,11,0.05)]">
        <h3 className="text-white font-bold text-base truncate">{grant.grantName}</h3>
        <p className="text-[#F59E0B] text-sm">{grant.funder}</p>
        {isTyping && (
          <div className="flex items-center gap-2 mt-2">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
            <span className="text-xs text-[rgba(255,255,255,0.4)]">Writing your draft...</span>
          </div>
        )}
      </div>

      {/* Sections */}
      <div className="flex-1 overflow-y-auto max-h-[55vh] p-4 flex flex-col gap-3">
        {SECTIONS.map((section) => {
          const text = (displayed as unknown as Record<string, string>)[section.key] || ""
          const full = (grant.applicationOutline as unknown as Record<string, string>)[section.key] || ""
          const isCurrentlyTyping = isTyping && text.length > 0 && text.length < full.length
          return (
            <div key={section.key} className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-base">{section.icon}</span>
                <h4 className="text-xs font-semibold text-[#F59E0B] uppercase tracking-wider">{section.title}</h4>
              </div>
              <p className="text-sm text-[rgba(255,255,255,0.75)] leading-relaxed">
                {text || <span className="text-[rgba(255,255,255,0.2)]">Generating...</span>}
                {isCurrentlyTyping && <span className="inline-block w-0.5 h-3.5 bg-[#F59E0B] ml-0.5 animate-pulse align-middle" />}
              </p>
            </div>
          )
        })}
      </div>

      {/* Actions */}
      <div className="p-4 border-t border-[rgba(255,255,255,0.07)] flex flex-col gap-2">
        <div className="flex gap-2">
          <button
            onClick={copyAll}
            className="flex-1 py-2.5 text-sm font-medium text-white bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-lg hover:bg-[rgba(255,255,255,0.1)] transition-all"
          >
            {copied ? "✅ Copied!" : "📋 Copy All"}
          </button>
          <button
            onClick={() => window.print()}
            className="flex-1 py-2.5 text-sm font-medium text-white bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-lg hover:bg-[rgba(255,255,255,0.1)] transition-all"
          >
            ⬇ Download
          </button>
        </div>
        <button
          onClick={() => { localStorage.removeItem("granthunter_profile"); router.push("/") }}
          className="w-full py-2 text-sm text-[rgba(255,255,255,0.4)] hover:text-white transition-colors"
        >
          ↩ Start Over
        </button>
      </div>
    </div>
  )
}
