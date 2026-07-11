"use client"

import { useLocale } from "next-intl"
import { useRouter, usePathname } from "next/navigation"
import { Globe } from "lucide-react"

const locales = [
  { code: "ro", label: "RO", flag: "🇷🇴" },
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "ru", label: "RU", flag: "🇷🇺" },
]

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split("/")
    segments[1] = newLocale
    router.push(segments.join("/"))
  }

  return (
    <div className="flex items-center gap-1">
      <Globe className="h-4 w-4 text-amber-700 dark:text-amber-300" />
      <div className="flex gap-1">
        {locales.map((loc) => (
          <button
            key={loc.code}
            onClick={() => switchLocale(loc.code)}
            className={`px-2 py-1 rounded text-sm font-medium transition-colors ${
              locale === loc.code
                ? "bg-amber-600 text-white dark:bg-amber-500"
                : "bg-amber-100 text-amber-900 hover:bg-amber-200 dark:bg-amber-900/30 dark:text-amber-100 dark:hover:bg-amber-800/50"
            }`}
            aria-label={`Switch to ${loc.label}`}
          >
            {loc.flag} {loc.label}
          </button>
        ))}
      </div>
    </div>
  )
}
