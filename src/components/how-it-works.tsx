"use client"

const STEPS = [
  {
    num: "01",
    icon: "📋",
    title: "Fill Your Profile",
    description: "Share your organization type, sector, country, and mission in 30 seconds.",
    color: "from-[#F59E0B]/20 to-transparent",
    borderColor: "group-hover:border-[#F59E0B]/30",
  },
  {
    num: "02",
    icon: "🤖",
    title: "Agent Activates",
    description: "Our AI scans 500+ funders including USAID, Gates Foundation, and AfDB in real-time.",
    color: "from-[#8B5CF6]/20 to-transparent",
    borderColor: "group-hover:border-[#8B5CF6]/30",
  },
  {
    num: "03",
    icon: "🎯",
    title: "Smart Scoring",
    description: "Each opportunity is scored against your profile across sector, geography, and stage.",
    color: "from-[#00d4aa]/20 to-transparent",
    borderColor: "group-hover:border-[#00d4aa]/30",
  },
  {
    num: "04",
    icon: "✍️",
    title: "Draft & Apply",
    description: "Get a full application outline with problem statement, budget, and impact metrics.",
    color: "from-[#f97316]/20 to-transparent",
    borderColor: "group-hover:border-[#f97316]/30",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="px-6 py-24 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-xs font-medium text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-full mb-4">
            HOW IT WORKS
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            From Profile to Proposal in{" "}
            <span className="bg-gradient-to-r from-[#F59E0B] to-[#8B5CF6] bg-clip-text text-transparent">
              4 Steps
            </span>
          </h2>
          <p className="text-[rgba(255,255,255,0.5)] max-w-lg mx-auto">
            The entire grant discovery and application drafting process, automated by AI.
          </p>
        </div>

        {/* Desktop: 4-column */}
        <div className="hidden md:grid md:grid-cols-4 gap-4">
          {STEPS.map((step) => (
            <div key={step.num} className="group relative">
              <div className={`relative p-6 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] ${step.borderColor} transition-all duration-500 hover:-translate-y-1 overflow-hidden h-full`}>
                {/* Gradient glow */}
                <div className={`absolute inset-0 bg-gradient-to-b ${step.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-bold text-[rgba(255,255,255,0.15)] font-mono">{step.num}</span>
                    <span className="text-3xl">{step.icon}</span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-[rgba(255,255,255,0.45)] leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: stacked */}
        <div className="md:hidden flex flex-col gap-3">
          {STEPS.map((step) => (
            <div key={step.num} className="flex items-start gap-4 p-5 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-xl">
              <span className="text-2xl shrink-0 mt-0.5">{step.icon}</span>
              <div>
                <h3 className="text-sm font-bold text-white mb-1">{step.title}</h3>
                <p className="text-xs text-[rgba(255,255,255,0.45)] leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
