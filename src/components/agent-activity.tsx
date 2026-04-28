"use client"
import { useEffect, useState } from "react"
import type { Profile } from "@/lib/types"

const STEPS = [
  { text: "Connecting to funding databases...", icon: "🔌" },
  { text: "Scanning USAID, Gates Foundation, AfDB...", icon: "🔍" },
  { text: "Analyzing 20+ opportunities...", icon: "📊" },
  { text: "Scoring matches against your profile...", icon: "🎯" },
  { text: "Generating application outlines...", icon: "✍️" },
]

export function AgentActivity({ isComplete, profile }: { isComplete: boolean, profile: Profile }) {
  const [visible, setVisible] = useState<number[]>([])
  const [done, setDone] = useState<number[]>([])
  const [logs, setLogs] = useState<string[]>([])
  const [showCursor, setShowCursor] = useState(true)

  const LOG_LINES = [
    `Parsing organization profile: ${profile.sector}, ${profile.country}, ${profile.stage} stage...`,
    "Querying USAID Feed the Future database...",
    `Found: 3 open calls matching ${profile.sector} + Sub-Saharan Africa`,
    "Checking eligibility: team size ✓, geography ✓, stage ✓",
    "Reading Gates Foundation grant page (2,400 words)...",
    "Extracting: deadline June 30, award $100K–$500K",
    "Running fit score: sector 10/10, geography 9/10, stage 8/10",
    "Final score: 92% match — flagging as top opportunity",
    "Drafting application outline for USAID grant...",
    "Done. 3 grants found, 1 outline ready.",
  ]

  useEffect(() => {
    // Blinking cursor
    const interval = setInterval(() => setShowCursor(s => !s), 500)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (isComplete) {
      setVisible([0, 1, 2, 3, 4])
      setDone([0, 1, 2, 3, 4])
      setLogs(LOG_LINES)
      return
    }

    setVisible([])
    setDone([])
    setLogs([])

    // Animate STEPS
    STEPS.forEach((_, i) => {
      setTimeout(() => setVisible(p => [...p, i]), i * 1000)
      setTimeout(() => setDone(p => [...p, i]), i * 1000 + 700)
    })

    // Animate LOGS
    LOG_LINES.forEach((line, i) => {
      setTimeout(() => {
        setLogs(prev => [...prev, line])
      }, i * 600)
    })
  }, [isComplete])

  const allDone = done.length === STEPS.length

  return (
    <div className="flex flex-col gap-4">
      {/* Status Ticker */}
      <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] p-5 rounded-xl">
        <div className="flex items-center gap-2 mb-5">
          {!allDone && <div className="w-2 h-2 bg-[#F59E0B] rounded-full animate-pulse" />}
          <h3 className="text-sm font-semibold text-white">
            {allDone ? "✦ Agent Complete" : "Agent Working..."}
          </h3>
        </div>

        <div className="flex flex-col gap-3">
          {STEPS.map((step, i) => {
            if (!visible.includes(i)) return null
            const isStepDone = done.includes(i)
            const isCurrent = visible.includes(i) && !isStepDone

            return (
              <div
                key={i}
                className="flex items-start gap-3 animate-in fade-in duration-300"
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5 transition-all duration-300 ${
                  isStepDone
                    ? "bg-[#00d4aa]/20 text-[#00d4aa]"
                    : "bg-[rgba(255,255,255,0.08)] text-[rgba(255,255,255,0.4)]"
                }`}>
                  {isStepDone ? "✓" : isCurrent ? (
                    <span className="w-2 h-2 bg-[#F59E0B] rounded-full animate-pulse" />
                  ) : "○"}
                </div>
                <div className="flex-1">
                  <span className={`text-sm transition-colors duration-300 ${
                    isStepDone
                      ? "text-[rgba(255,255,255,0.7)]"
                      : "text-[rgba(255,255,255,0.4)]"
                  }`}>
                    {step.icon} {step.text}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Terminal Log Panel */}
      <div className="bg-[#0d1117] border border-[rgba(255,255,255,0.1)] rounded-lg p-4 font-mono text-[11px] leading-relaxed overflow-hidden">
        <div className="flex items-center justify-between mb-3 border-b border-[rgba(255,255,255,0.05)] pb-2">
          <span className="text-[rgba(255,255,255,0.3)] uppercase tracking-widest text-[9px]">Agent Activity Log</span>
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-[#ff5f56]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#27c93f]" />
          </div>
        </div>
        
        <div className="flex flex-col gap-1 h-[200px] overflow-y-auto scrollbar-hide">
          {logs.map((log, i) => (
            <div key={i} className="animate-in fade-in slide-in-from-left-1 duration-300">
              <span className="text-[#00d4aa] mr-2">{">"}</span>
              <span className="text-white opacity-90">{log}</span>
            </div>
          ))}
          {!isComplete && (
            <div className="flex items-center">
              <span className="text-[#00d4aa] mr-2">{">"}</span>
              <span className={`w-2 h-4 bg-[#00d4aa] ${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity`} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
