"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import Image from "next/image"

const quickLinks = [
  { href: "/", label: "Trang chủ" },
  { href: "/technology", label: "Công nghệ" },
  { href: "/evidence", label: "Bằng chứng" },
  { href: "/faq", label: "FAQ" },
]

const docs = [
  // { href: "/legal", label: "Pháp lý", external: false },
  // { href: "/privacy", label: "Chính sách bảo mật", external: false },
  // { href: "/terms", label: "Điều khoản sử dụng", external: false },
  { href: "/GPKD%20ION%20BAC.pdf", label: "Giấy phép kinh doanh Ion Bạc", external: true },
  { href: "/KET%20QUA%20THU%20NGHIEM%20ION%20BAC.pdf", label: "Kết quả thử nghiệm Ion Bạc", external: true },
  { href: "/KET%20QUA%20THU%20NGHIEM%20VITA.pdf", label: "Kết quả thử nghiệm Vita", external: true },
  { href: "/PHIEU%20YEU%20CAU%20NHAN%20THU%20NGHIEM.pdf", label: "Phiếu yêu cầu nhận thử nghiệm", external: true },
]

const contacts = [
  { label: "Trụ sở", value: "Số 4 Lê Tuấn Mậu, P.13, Q.6, TP.HCM" },
  { label: "Hotline", value: "1900 3165" },
  { label: "Email", value: "info@ionbac.com" },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-slate-950 text-slate-300">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.16),transparent_65%)]" />
      <div className="container relative z-10 py-12 md:py-16">
        <div className="mb-12 grid gap-10 lg:grid-cols-[1.3fr,1fr]">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex relative items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-lg font-bold text-white h-20 w-24">
                <Image
              src="/Logo-ion-bac-fn.png"
              alt="Ion Bạc"
              fill
              sizes="40px"
              className="object-contain group-1.5 p-2"
              priority
            />
              </div>
              <div>
                
                <h3 className="text-2xl font-semibold text-white">ION BẠC</h3>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Giải pháp nước sinh học tích hợp ion bạc Ag+ cho gia đình hiện đại. Từ công nghệ lõi đến trải nghiệm người dùng đều được nghiên cứu bởi Thiên Hương Biotechnology.
            </p>
            <Button
              asChild
              variant="secondary"
              className="rounded-full border border-white/20 bg-white/10 px-6 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20"
            >
              <a href="/H%C6%AF%E1%BB%9ANG%20D%E1%BA%AAN%20S%E1%BB%AC%20D%E1%BB%A4NG%20%26%20V%E1%BA%ACC%20H%C3%80NH%20M%C3%81Y%20L%E1%BB%8CC%20N%C6%AF%E1%BB%9AC.docx" download className="flex items-center gap-2">
                Tải hướng dẫn sử dụng
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Điều hướng</h4>
              <ul className="space-y-3 text-sm">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-slate-300 transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Tài liệu</h4>
              <ul className="space-y-3 text-sm">
                {docs.map((doc) => (
                  <li key={doc.href}>
                    <Link
                      href={doc.href}
                      className="text-slate-300 transition hover:text-white"
                      target={doc.external ? "_blank" : undefined}
                      rel={doc.external ? "noopener noreferrer" : undefined}
                    >
                      {doc.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Liên hệ</h4>
              <ul className="space-y-3 text-sm text-slate-300">
                {contacts.map((contact) => (
                  <li key={contact.label}>
                    <p className="text-xs uppercase tracking-[0.25em] text-blue-400">{contact.label}</p>
                    <p className="mt-1 font-medium text-white">{contact.value}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator className="bg-slate-800/60" />

        <div className="mt-8 flex flex-col items-center justify-center gap-4 text-xs text-slate-500 md:flex-row">
          <p>© 2025 Công Ty Cổ Phẩn Nươc Từ Trường Ion Bạc. Giữ bản quyền mọi hình ảnh và tài liệu.</p>
          {/* <div className="flex gap-6">
            <Link href="/terms" className="transition hover:text-white">
              Điều khoản dịch vụ
            </Link>
            <Link href="/privacy" className="transition hover:text-white">
              Chính sách bảo mật
            </Link>
            <Link href="/legal" className="transition hover:text-white">
              Pháp lý
            </Link>
          </div> */}
        </div>
      </div>
    </footer>
  )
}
