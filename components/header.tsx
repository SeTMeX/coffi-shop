"use client"

import { useTranslations } from "next-intl"
import { Coffee } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { LanguageSwitcher } from "./language-switcher"

export function Header() {
  const t = useTranslations("nav")

  return (
    <header className="sticky top-0 z-50 w-full border-b border-amber-200 dark:border-amber-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coffee className="h-8 w-8 text-amber-600 dark:text-amber-400" />
            <h1 className="text-2xl font-bold text-amber-900 dark:text-amber-100">
              Coffee Store
            </h1>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-amber-900 dark:text-amber-100 hover:text-amber-600 dark:hover:text-amber-400 transition-colors font-medium">
              {t("home")}
            </a>
            <a href="#products" className="text-amber-900 dark:text-amber-100 hover:text-amber-600 dark:hover:text-amber-400 transition-colors font-medium">
              {t("products")}
            </a>
            <a href="#" className="text-amber-900 dark:text-amber-100 hover:text-amber-600 dark:hover:text-amber-400 transition-colors font-medium">
              {t("about")}
            </a>
            <a href="#" className="text-amber-900 dark:text-amber-100 hover:text-amber-600 dark:hover:text-amber-400 transition-colors font-medium">
              {t("contact")}
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}
