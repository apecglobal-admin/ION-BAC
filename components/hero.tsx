"use client"

import Image from "next/image"
import { ArrowRight, Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const stats = [
  { label: "Chuẩn an toàn nước uống", value: "QCVN 01:2009/BYT" },
  { label: "Giới hạn Ag+", value: "≤ 0.05 mg/L (theo hồ sơ thử nghiệm)" },
  { label: "Tài liệu đối chiếu", value: "Công bố & kiểm nghiệm độc lập" },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-y border-slate-200/60 bg-gradient-to-br from-white via-slate-50 to-white dark:border-slate-800 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,_rgba(100,116,139,0.08),_transparent_70%)] dark:bg-[radial-gradient(circle_at_top,_rgba(51,65,85,0.4),_transparent_70%)]" />

      <div className="container relative z-10 grid gap-16 py-20 md:grid-cols-2 md:items-center md:py-24 lg:py-28">
        <div className="flex flex-col gap-10">
          <div className="space-y-6">
            <Badge className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-1 text-sm font-medium text-slate-600 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
              <Sparkles className="size-4 text-slate-500 dark:text-slate-300" />
              Dòng máy lọc nước cao cấp Vita Plus
            </Badge>

            <p className="text-sm font-medium uppercase tracking-[0.28em] text-slate-400 dark:text-slate-500">
              Công Ty Cổ Phần Nước Từ Trường Ion Bạc
            </p>

            <div className="space-y-6">
              <h1 className="text-4xl font-semibold leading-tight text-slate-900 dark:text-white md:text-5xl lg:text-6xl">
                Nguồn nước chuẩn hóa theo dữ liệu kiểm nghiệm độc lập
              </h1>
              <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300 md:text-xl">
                Vita Plus triển khai chuỗi lọc đa tầng và buồng điện phân bạc ion Ag+ nhằm duy trì nồng độ kim loại trong ngưỡng QCVN 01:2009/BYT; kết quả hóa lý và vi sinh được đối chiếu định kỳ và công bố toàn bộ trong mục tài liệu.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button size="lg" className="h-12 rounded-full bg-slate-900 px-7 text-base font-semibold text-white shadow transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
              Đăng ký tư vấn
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="h-12 rounded-full border border-transparent px-6 text-base font-semibold text-slate-700 transition hover:border-slate-200 hover:bg-white hover:text-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-900"
            >
              <a href="#mechanism" className="flex items-center gap-2">
                Tìm hiểu công nghệ
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/60 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
              >
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  {stat.label}
                </p>
                <p className="mt-3 text-xl font-semibold text-slate-900 dark:text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end">
          <div className="relative w-full max-w-sm overflow-hidden rounded-[32px] border border-slate-200/70 bg-white/80 p-6 shadow-xl shadow-slate-200/40 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/60 dark:shadow-slate-900/40">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] border border-slate-200/80 bg-slate-100/70 dark:border-slate-800 dark:bg-slate-950">
              <Image
                src="/may loc nuoc 02.png"
                alt="Máy lọc nước sinh học Vita Plus"
                fill
                priority
                className="object-contain"
              />
            </div>
            <div className="mt-6 rounded-2xl border border-slate-200/70 bg-white/90 p-5 text-sm leading-relaxed text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
              Thiết kế tối giản với bề mặt mờ cao cấp, điểm nhấn mạ bạc và hệ thống hiển thị tinh gọn giúp thiết bị hài hòa với mọi không gian bếp hoặc phòng khách.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
