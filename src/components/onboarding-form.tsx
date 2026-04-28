"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import type { Profile } from "@/lib/types"

const ORG_TYPES = ["Startup", "NGO", "Research Lab", "Social Enterprise"] as const
const SECTORS = ["AgriTech", "HealthTech", "EdTech", "CleanEnergy", "Other"] as const
const TEAM_SIZES = ["1-5", "6-20", "20+"] as const
const STAGES = ["Idea", "Seed", "Growth", "Established"] as const

export function OnboardingForm() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [profile, setProfile] = useState<Profile>({
    orgName: "",
    orgType: "",
    sector: "",
    country: "Ethiopia",
    teamSize: "",
    stage: "",
    mission: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    localStorage.setItem("granthunter_profile", JSON.stringify(profile))
    router.push("/results")
  }

  const isValid = 
    profile.orgName && 
    profile.orgType && 
    profile.sector && 
    profile.country && 
    profile.teamSize && 
    profile.stage && 
    profile.mission

  return (
    <section id="onboarding" className="relative px-6 py-24">
      <div className="relative max-w-3xl mx-auto">
        {/* Animated Background Glow */}
        <div className="absolute -inset-[2px] bg-gradient-to-r from-[#F59E0B] via-[#8B5CF6] to-[#00d4aa] rounded-2xl blur-xl opacity-20 animate-pulse" style={{ animationDuration: "3s" }} />
        
        <form 
          onSubmit={handleSubmit}
          className="relative bg-[rgba(20,20,28,0.6)] backdrop-blur-2xl border border-[rgba(255,255,255,0.08)] p-8 sm:p-12 rounded-2xl shadow-2xl"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-3">Tell us about your organization</h2>
            <p className="text-[rgba(255,255,255,0.5)]">We&apos;ll use this profile to match you with exactly the right grants.</p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {/* Input Group */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[rgba(255,255,255,0.7)] uppercase tracking-wider">Organization Name</label>
              <input
                type="text"
                value={profile.orgName}
                onChange={(e) => setProfile({ ...profile, orgName: e.target.value })}
                placeholder="e.g. AgriVolt"
                className="w-full px-5 py-4 text-white bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.1)] rounded-xl focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B] transition-all duration-300 placeholder-[rgba(255,255,255,0.2)]"
              />
            </div>

            {/* Input Group */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[rgba(255,255,255,0.7)] uppercase tracking-wider">Organization Type</label>
              <select
                value={profile.orgType}
                onChange={(e) => setProfile({ ...profile, orgType: e.target.value as Profile['orgType'] })}
                className="w-full px-5 py-4 text-white bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.1)] rounded-xl focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B] transition-all duration-300 appearance-none cursor-pointer"
              >
                <option value="" className="bg-[#08080F]">Select type...</option>
                {ORG_TYPES.map((type) => (<option key={type} value={type} className="bg-[#08080F]">{type}</option>))}
              </select>
            </div>

            {/* Input Group */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[rgba(255,255,255,0.7)] uppercase tracking-wider">Sector</label>
              <select
                value={profile.sector}
                onChange={(e) => setProfile({ ...profile, sector: e.target.value as Profile['sector'] })}
                className="w-full px-5 py-4 text-white bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.1)] rounded-xl focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B] transition-all duration-300 appearance-none cursor-pointer"
              >
                <option value="" className="bg-[#08080F]">Select sector...</option>
                {SECTORS.map((sector) => (<option key={sector} value={sector} className="bg-[#08080F]">{sector}</option>))}
              </select>
            </div>

            {/* Input Group */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[rgba(255,255,255,0.7)] uppercase tracking-wider">Country</label>
              <input
                type="text"
                value={profile.country}
                onChange={(e) => setProfile({ ...profile, country: e.target.value })}
                placeholder="e.g. Ethiopia"
                className="w-full px-5 py-4 text-white bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.1)] rounded-xl focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B] transition-all duration-300 placeholder-[rgba(255,255,255,0.2)]"
              />
            </div>

            {/* Pills Group */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[rgba(255,255,255,0.7)] uppercase tracking-wider">Team Size</label>
              <div className="flex gap-2">
                {TEAM_SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setProfile({ ...profile, teamSize: size })}
                    className={`flex-1 px-4 py-3.5 text-sm font-semibold rounded-xl border transition-all duration-300 hover:-translate-y-0.5 ${profile.teamSize === size ? "text-[#08080F] bg-[#F59E0B] border-[#F59E0B] shadow-[0_0_15px_rgba(245,158,11,0.3)]" : "text-white bg-[rgba(0,0,0,0.3)] border-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.3)]"}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Pills Group */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[rgba(255,255,255,0.7)] uppercase tracking-wider">Stage</label>
              <div className="flex flex-wrap gap-2">
                {STAGES.map((stage) => (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setProfile({ ...profile, stage: stage })}
                    className={`flex-1 min-w-[70px] px-3 py-3.5 text-sm font-semibold rounded-xl border transition-all duration-300 hover:-translate-y-0.5 ${profile.stage === stage ? "text-[#08080F] bg-[#F59E0B] border-[#F59E0B] shadow-[0_0_15px_rgba(245,158,11,0.3)]" : "text-white bg-[rgba(0,0,0,0.3)] border-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.3)]"}`}
                  >
                    {stage}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-8">
            <label className="text-xs font-bold text-[rgba(255,255,255,0.7)] uppercase tracking-wider">Mission / Focus</label>
            <textarea
              value={profile.mission}
              onChange={(e) => setProfile({ ...profile, mission: e.target.value })}
              placeholder="Briefly describe what you do (e.g. helping smallholder farmers access solar irrigation technology to improve yields...)"
              rows={4}
              className="w-full px-5 py-4 text-white bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.1)] rounded-xl focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B] transition-all duration-300 resize-none placeholder-[rgba(255,255,255,0.2)]"
            />
          </div>

          <button
            type="submit"
            disabled={!isValid || isSubmitting}
            className="group relative w-full mt-10 px-6 py-5 text-lg font-bold text-[#08080F] bg-[#F59E0B] rounded-xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(245,158,11,0.4)] disabled:opacity-50 disabled:hover:shadow-none overflow-hidden"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-[#08080F]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Launching Agent...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Launch AI Grant Agent
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            )}
            {!isSubmitting && <span className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />}
          </button>
        </form>
      </div>
    </section>
  )
}
