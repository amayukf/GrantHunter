"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLightMode, setIsLightMode] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const toggleTheme = () => {
    setIsLightMode(!isLightMode)
    document.documentElement.classList.toggle('light-theme')
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-500 ${
          scrolled || isMobileMenuOpen
            ? "backdrop-blur-xl bg-[#08080F]/90 border-b border-[rgba(255,255,255,0.08)] shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2 group z-50" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="relative">
            <span className="text-xl font-bold text-white tracking-tight">GrantHunter</span>
            <span className="absolute -right-4 -top-1 text-[#F59E0B] text-xs">✦</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-6 text-sm font-medium text-[rgba(255,255,255,0.6)]">
            <Link href="#how-it-works" className="hover:text-white transition-colors">How it Works</Link>
            <Link href="#testimonials" className="hover:text-white transition-colors">Testimonials</Link>
          </div>
          
          <button onClick={toggleTheme} className="p-2 text-white bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-full hover:bg-[rgba(255,255,255,0.1)] transition-colors">
            {isLightMode ? "🌙" : "☀️"}
          </button>

          <Link
            href="#onboarding"
            className="group relative px-5 py-2.5 text-sm font-semibold text-[#08080F] bg-[#F59E0B] rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:scale-105 active:scale-95"
          >
            Start Free
            <span className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-3 z-50">
          <button onClick={toggleTheme} className="p-2 text-white bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-full">
            {isLightMode ? "🌙" : "☀️"}
          </button>
          <button 
            className="text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div className={`fixed inset-0 z-40 bg-[#08080F] pt-24 px-6 flex flex-col gap-6 md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}>
        <Link href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-bold text-white border-b border-[rgba(255,255,255,0.1)] pb-4">How it Works</Link>
        <Link href="#testimonials" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-bold text-white border-b border-[rgba(255,255,255,0.1)] pb-4">Testimonials</Link>
        <Link
          href="#onboarding"
          onClick={() => setIsMobileMenuOpen(false)}
          className="mt-4 px-6 py-4 text-center text-lg font-bold text-[#08080F] bg-[#F59E0B] rounded-xl shadow-[0_0_30px_rgba(245,158,11,0.3)]"
        >
          Start Free
        </Link>
      </div>
    </>
  )
}
