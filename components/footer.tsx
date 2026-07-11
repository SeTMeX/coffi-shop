"use client"

import { useTranslations } from "next-intl"
import { Coffee, Mail, Phone } from "lucide-react"

export function Footer() {
  const t = useTranslations("footer")

  return (
    <footer className="w-full border-t border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-2">
            <Coffee className="h-6 w-6 text-amber-600 dark:text-amber-400" />
            <span className="text-lg font-bold text-amber-900 dark:text-amber-100">
              Coffee Store
            </span>
          </div>
          
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-amber-900 dark:text-amber-100">
              {t("contact")}
            </h3>
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
              <Mail className="h-4 w-4" />
              <span>info@coffeestore.com</span>
            </div>
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
              <Phone className="h-4 w-4" />
              <span>+40 123 456 789</span>
            </div>
          </div>

          <div className="text-amber-700 dark:text-amber-300">
            <p>© 2024 Coffee Store. {t("rights")}.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
