"use client"

import { useTheme } from "@/hooks/use-theme"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function Header() {
  const { theme, toggleTheme, mounted } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  if (!mounted) return null

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-slate-800 dark:bg-slate-950/95">
      <div className="container flex h-24 items-center justify-between">
        <Link href="/" className="flex items-center gap-3 font-semibold text-lg">
          <div className="relative h-20 w-24 overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-blue-500 to-cyan-500 dark:border-slate-700 dark:bg-slate-900">
            <Image
              src="/Logo-ion-bac-fn.png"
              alt="Ion Bạc"
              fill
              sizes="40px"
              className="object-contain group-1.5 p-2"
              priority
            />
          </div>
          <span className="hidden sm:inline text-slate-800 dark:text-slate-100">
            Ion Bạc
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Trang chủ
          </Link>
          <Link
            href="/evidence"
            className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Bằng chứng khoa học
          </Link>
          <Link
            href="/faq"
            className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Câu hỏi thường gặp
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Liên hệ
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Chuyển đổi chế độ">
            <span className="text-lg">{theme === "light" ? "🌙" : "☀️"}</span>
          </Button>

          <Button className="hidden sm:inline-flex bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600">
            Yêu cầu Demo
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Chuyển đổi menu"
          >
            <span className="text-lg">{mobileMenuOpen ? "✕" : "☰"}</span>
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
          <nav className="container py-4 flex flex-col gap-4">
            <Link href="/" className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400">
              Trang chủ
            </Link>
            <Link href="/evidence" className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400">
              Bằng chứng khoa học
            </Link>
            <Link href="/faq" className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400">
              Câu hỏi thường gặp
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400">
              Liên hệ
            </Link>
            <Button className="w-full bg-blue-600 hover:bg-blue-700">Yêu cầu Demo</Button>
          </nav>
        </div>
      )}
    </header>
  )
}
