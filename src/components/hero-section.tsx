"use client"

import { useEffect, useRef, useState } from "react"

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 2000
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref}>{count}{suffix}</span>
}

export function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center px-6 pt-36 pb-20 text-center overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#F59E0B]/8 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "4s" }} />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[#8B5CF6]/8 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "6s", animationDelay: "2s" }} />
        <div className="absolute bottom-1/4 left-1/2 w-64 h-64 bg-[#00d4aa]/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "5s", animationDelay: "1s" }} />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#08080F]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-xs font-medium text-[rgba(255,255,255,0.7)] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-full animate-fade-up" style={{ animationDelay: '100ms', opacity: 0 }}>
          <span className="w-2 h-2 bg-[#00d4aa] rounded-full animate-pulse" />
          ⚡ Powered by Groq AI
        </div>

        <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] text-balance animate-fade-up" style={{ animationDelay: '200ms', opacity: 0 }}>
          Find{" "}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-[#F59E0B] via-[#f97316] to-[#8B5CF6] bg-clip-text text-transparent">
              Funding
            </span>
            <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#F59E0B] to-[#8B5CF6] rounded-full opacity-50" />
          </span>
          <br />
          Before Your
          <br />
          Competitors Do
        </h1>

        <p className="mt-8 text-lg text-[rgba(255,255,255,0.55)] max-w-xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '300ms', opacity: 0 }}>
          AI agent that scans 500+ funders, scores your fit, and drafts your grant application in minutes — built for African innovators.
        </p>

        {/* CTA Button */}
        <div className="mt-10 animate-fade-up flex justify-center" style={{ animationDelay: '400ms', opacity: 0 }}>
          <a
            href="#onboarding"
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-[#08080F] bg-[#F59E0B] rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(245,158,11,0.5)] hover:-translate-y-1 active:scale-95"
          >
            Start Hunting Grants
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            <span className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>

        {/* Animated stat counters */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-16 animate-fade-up" style={{ animationDelay: '500ms', opacity: 0 }}>
          {[
            { value: 500, suffix: "+", label: "Funders Tracked", color: "text-[#F59E0B]", border: "border-[#F59E0B]/20" },
            { value: 2, suffix: "B+", label: "In Open Grants", color: "text-[#8B5CF6]", border: "border-[#8B5CF6]/20" },
            { value: 12, suffix: "", label: "Countries Served", color: "text-[#00d4aa]", border: "border-[#00d4aa]/20" },
          ].map(({ value, suffix, label, color, border }) => (
            <div
              key={label}
              className={`flex flex-col items-center gap-1 px-6 py-4 bg-[rgba(255,255,255,0.03)] border ${border} rounded-2xl`}
            >
              <span className={`text-3xl font-black ${color}`}>
                {label === "In Open Grants" && "$"}
                <AnimatedCounter target={value} suffix={suffix} />
              </span>
              <span className="text-xs text-[rgba(255,255,255,0.4)] font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
