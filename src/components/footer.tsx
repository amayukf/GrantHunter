export function Footer() {
  return (
    <footer className="relative px-6 py-12 border-t border-[rgba(255,255,255,0.05)]">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + tagline */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-white">GrantHunter</span>
              <span className="text-[#F59E0B]">✦</span>
            </div>
            <p className="text-xs text-[rgba(255,255,255,0.35)]">AI-powered grant discovery for African innovators</p>
          </div>

          {/* Tech stack */}
          <div className="flex items-center gap-3">
            {["Next.js", "Groq AI", "Vercel"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-[10px] font-medium text-[rgba(255,255,255,0.5)] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Hackathon */}
          <div className="text-center md:text-right">
            <p className="text-xs text-[rgba(255,255,255,0.5)]">
              Built for <span className="text-[#F59E0B] font-semibold">Zero to Agent Hackathon</span>
            </p>
            <p className="text-[10px] text-[rgba(255,255,255,0.25)] mt-1">
              © 2026 GrantHunter. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
