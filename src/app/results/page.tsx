"use client"

import { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import type { Profile, Grant } from "@/lib/types"
import { FALLBACK_GRANTS } from "@/lib/types"
import { ProfileSummary } from "@/components/profile-summary"
import { AgentActivity } from "@/components/agent-activity"
import { GrantCard } from "@/components/grant-card"
import { OutlinePanel } from "@/components/outline-panel"
import { SkeletonCard } from "@/components/skeleton-card"
import { Footer } from "@/components/footer"

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000)
    return () => clearTimeout(t)
  }, [onClose])

  return (
    <div className="fixed top-20 right-6 z-[100] flex items-center gap-3 px-5 py-3 bg-[#00d4aa]/15 border border-[#00d4aa]/30 backdrop-blur-xl rounded-xl shadow-[0_8px_32px_rgba(0,212,170,0.2)] animate-in slide-in-from-right duration-300">
      <span className="text-[#00d4aa] text-lg">✓</span>
      <span className="text-sm text-white font-medium">{message}</span>
    </div>
  )
}

export default function ResultsPage() {
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [grants, setGrants] = useState<Grant[]>([])
  const [selectedGrant, setSelectedGrant] = useState<Grant | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const fetchGrants = useCallback(async (profileData: Profile) => {
    setIsLoading(true)

    try {
      const response = await fetch("/api/hunt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile: profileData }),
      })

      if (!response.ok) throw new Error("Failed to fetch grants")

      const data = await response.json()
      if (data.grants && data.grants.length > 0) {
        setGrants(data.grants)
        setToast(`Found ${data.grants.length} matching grants!`)
      } else {
        throw new Error("No grants in response")
      }
    } catch (err) {
      console.error("Grant fetch error:", err)
      setIsDemoMode(true)
      setGrants(FALLBACK_GRANTS)
      setToast("Showing demo grants (AI unavailable)")
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const savedProfile = localStorage.getItem("granthunter_profile")
    if (!savedProfile) { router.push("/"); return }
    try {
      const profileData = JSON.parse(savedProfile) as Profile
      setProfile(profileData)
      fetchGrants(profileData)
    } catch { router.push("/") }
  }, [router, fetchGrants])

  if (!profile) return null

  return (
    <div className="min-h-screen bg-[#08080F] flex flex-col text-white">
      {/* Toast notification */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* Navbar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-xl bg-[#08080F]/90 border-b border-[rgba(255,255,255,0.05)]">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold">GrantHunter</span>
          <span className="text-[#F59E0B]">&#10022;</span>
        </Link>
        <div className="flex items-center gap-4">
          {isDemoMode && (
            <span className="px-3 py-1 text-xs font-medium text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-full">
              Demo Mode
            </span>
          )}
          {!isLoading && !isDemoMode && (
            <span className="hidden sm:flex items-center gap-1.5 px-3 py-1 text-xs text-[#00d4aa] bg-[#00d4aa]/10 border border-[#00d4aa]/20 rounded-full">
              <span className="w-1.5 h-1.5 bg-[#00d4aa] rounded-full" />
              AI Connected
            </span>
          )}
          <Link
            href="/"
            className="px-4 py-2 text-sm font-medium border border-[rgba(255,255,255,0.15)] rounded-lg hover:bg-[rgba(255,255,255,0.05)] transition-all"
          >
            New Search
          </Link>
        </div>
      </nav>

      <main className="flex-1 px-4 py-6 lg:px-6">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-[300px_1fr_340px] gap-6">
          {/* Left sidebar */}
          <div className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
            <ProfileSummary profile={profile} />
            <AgentActivity isComplete={!isLoading} profile={profile} />
          </div>

          {/* Center: grants */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Your Top Grant Matches</h2>
              {!isLoading && (
                <span className="text-xs text-[rgba(255,255,255,0.4)]">
                  {grants.length} results
                </span>
              )}
            </div>
            {isLoading ? (
              <div className="flex flex-col gap-4">
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {grants.map((grant) => (
                  <GrantCard
                    key={grant.id}
                    grant={grant}
                    isSelected={selectedGrant?.id === grant.id}
                    onSelect={() => setSelectedGrant(grant)}
                    onGenerateOutline={() => setSelectedGrant(grant)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right sidebar */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <OutlinePanel grant={selectedGrant} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
