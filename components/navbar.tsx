"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@hugeicons/react"
import { SunIcon, MoonIcon, InstagramIcon, TelegramIcon, WhatsappIcon } from "@hugeicons/core-free-icons"

function SocialLink({ href, label, color, children }: { href: string; label: string; color: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`inline-flex items-center justify-center size-9 rounded-full transition-colors hover:bg-muted/50 ${color}`}
    >
      {children}
    </a>
  )
}

export function Navbar() {
  const [isDark, setIsDark] = useState(true)
  const [lang, setLang] = useState<"EN" | "UA">("EN")

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  const toggleLang = () => {
    setLang(lang === "EN" ? "UA" : "EN")
  }

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md border-b border-border">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <span className="text-primary text-xl font-bold">&lt;&gt;</span>
        <span className="text-foreground font-semibold text-lg">Yevhen Kryvtsov</span>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-1">
        {/* Social icons */}
        <SocialLink href="https://instagram.com" label="Instagram" color="text-pink-500 hover:text-pink-400">
          <HugeiconsIcon icon={InstagramIcon} strokeWidth={2} size={18} />
        </SocialLink>

        <SocialLink href="https://t.me" label="Telegram" color="text-sky-400 hover:text-sky-300">
          <HugeiconsIcon icon={TelegramIcon} strokeWidth={2} size={18} />
        </SocialLink>

        <SocialLink href="https://wa.me" label="WhatsApp" color="text-green-500 hover:text-green-400">
          <HugeiconsIcon icon={WhatsappIcon} strokeWidth={2} size={18} />
        </SocialLink>

        {/* Divider */}
        <div className="w-px h-5 bg-border mx-1" />

        {/* Language switch */}
        <Button variant="ghost" size="sm" onClick={toggleLang} className="text-xs font-medium">
          {lang}
        </Button>

        {/* Theme switch */}
        <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme" className={isDark ? "text-yellow-400 hover:text-yellow-300" : "text-blue-400 hover:text-blue-300"}>
          <HugeiconsIcon icon={isDark ? SunIcon : MoonIcon} strokeWidth={2} />
        </Button>

        {/* Divider */}
        <div className="w-px h-5 bg-border mx-1" />

        {/* Hire Me */}
        <a
          href="#contact"
          className="relative ml-1 inline-flex items-center justify-center px-5 py-1.5 text-sm font-semibold text-white rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_rgba(34,211,238,0.35)] group/hire"
        >
          {/* Animated gradient background */}
          <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 bg-[length:200%_100%] animate-[shimmer_3s_ease-in-out_infinite]" />
          {/* Glass overlay */}
          <span className="absolute inset-[1px] rounded-full bg-white/[0.08] backdrop-blur-sm" />
          {/* Glow ring */}
          <span className="absolute inset-0 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)]" />
          <span className="relative z-10">Hire Me</span>
        </a>
      </div>
    </nav>
  )
}
