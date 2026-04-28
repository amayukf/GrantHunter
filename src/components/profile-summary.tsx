"use client"
import type { Profile } from "@/lib/types"

const FIELD_MAP = [
  { key: "sector", label: "Sector", icon: "🏷️" },
  { key: "country", label: "Country", icon: "🌍" },
  { key: "stage", label: "Stage", icon: "📈" },
  { key: "teamSize", label: "Team", icon: "👥" },
] as const

export function ProfileSummary({ profile }: { profile: Profile }) {
  return (
    <div className="relative bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl overflow-hidden">
      {/* Top gradient accent */}
      <div className="h-1 bg-gradient-to-r from-[#F59E0B] via-[#f97316] to-[#8B5CF6]" />

      <div className="p-5">
        <h3 className="text-[10px] font-semibold text-[rgba(255,255,255,0.35)] uppercase tracking-[0.15em] mb-4">Your Profile</h3>

        {/* Org name + type */}
        <div className="mb-4">
          <p className="text-lg font-bold text-white truncate">{profile.orgName || "Organization"}</p>
          <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-full">
            {profile.orgType}
          </span>
        </div>

        <div className="h-px bg-[rgba(255,255,255,0.06)] mb-4" />

        {/* Fields grid */}
        <div className="grid grid-cols-2 gap-3">
          {FIELD_MAP.map(({ key, label, icon }) => (
            <div key={key} className="flex items-start gap-2">
              <span className="text-sm mt-0.5">{icon}</span>
              <div>
                <p className="text-[10px] text-[rgba(255,255,255,0.35)] uppercase tracking-wider">{label}</p>
                <p className="text-sm text-white font-medium">{(profile as unknown as Record<string, string>)[key]}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mission */}
        {profile.mission && (
          <>
            <div className="h-px bg-[rgba(255,255,255,0.06)] my-4" />
            <div>
              <p className="text-[10px] text-[rgba(255,255,255,0.35)] uppercase tracking-wider mb-1">Mission</p>
              <p className="text-xs text-[rgba(255,255,255,0.6)] leading-relaxed line-clamp-3">{profile.mission}</p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
