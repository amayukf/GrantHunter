"use client"

const TESTIMONIALS = [
  {
    quote: "GrantHunter found us a $200K USAID grant we would have never discovered on our own. The AI-generated outline saved us weeks.",
    name: "Amara Okafor",
    title: "CEO, AgriVolt Nigeria",
    emoji: "🇳🇬",
  },
  {
    quote: "We went from zero funding to three active applications in a single afternoon. This tool is a game-changer for African startups.",
    name: "Fatima Abdi",
    title: "Founder, CleanWater Kenya",
    emoji: "🇰🇪",
  },
  {
    quote: "The match scoring is incredibly accurate. Every grant it recommended was a genuine fit for our EdTech mission in Ethiopia.",
    name: "Dawit Lemma",
    title: "Director, LearnBridge Ethiopia",
    emoji: "🇪🇹",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 text-xs font-medium text-[#00d4aa] bg-[#00d4aa]/10 border border-[#00d4aa]/20 rounded-full mb-4">
            TRUSTED BY AFRICAN INNOVATORS
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Loved by{" "}
            <span className="bg-gradient-to-r from-[#00d4aa] to-[#8B5CF6] bg-clip-text text-transparent">
              Founders
            </span>{" "}
            Across Africa
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="group relative p-6 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.15)] transition-all duration-300 hover:-translate-y-1"
            >
              {/* Quote */}
              <div className="absolute top-4 right-4 text-4xl text-[rgba(255,255,255,0.04)] font-serif">&ldquo;</div>
              <p className="text-sm text-[rgba(255,255,255,0.7)] leading-relaxed mb-6 relative z-10">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F59E0B]/30 to-[#8B5CF6]/30 flex items-center justify-center text-lg border border-[rgba(255,255,255,0.1)]">
                  {t.emoji}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-[rgba(255,255,255,0.4)]">{t.title}</p>
                </div>
              </div>

              {/* Stars */}
              <div className="mt-4 flex gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="text-[#F59E0B] text-xs">★</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
