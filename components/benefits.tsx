"use client"

import Image from "next/image"
import { Download, ShieldCheck, Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const benefits = [
  {
    title: "Kích hoạt miễn dịch",
    description: "Ag+ nano kích thích cơ chế bảo vệ tự nhiên, ngăn chặn vi sinh gây hại và hỗ trợ kháng viêm.",
    image: "/Standee%20chai%20n%c6%b0%e1%bb%9bc%20VITA%20PLUS.png",
  },
  {
    title: "Cân bằng nội môi",
    description: "Khoáng vi lượng được tinh chỉnh giúp cân bằng pH, ổn định điện giải và giảm mệt mỏi.",
    image: "/may%20l%e1%bb%8dc%20nuoc%2004.jpg",
  },
  {
    title: "Phục hồi làn da",
    description: "Nước cấu trúc nano thẩm thấu nhanh, cấp ẩm sâu và hỗ trợ quá trình tái tạo da.",
    image: "/Ion%20b%e1%ba%a1c%20(2m4%20x%201m65).png",
  },
  {
    title: "Chăm sóc đường ruột",
    description: "Tăng lợi khuẩn, hỗ trợ tiêu hóa, giảm nguy cơ rối loạn đường ruột cho cả gia đình.",
    image: "/may%20l%e1%bb%8dc%20nuoc%2002.png",
  },
  {
    title: "Bổ sung năng lượng",
    description: "Điện trường từ hóa giúp nước giữ năng lượng cao, giảm stress oxy hóa và cải thiện giấc ngủ.",
    image: "/may%20l%e1%bb%8dc%20nuoc%2003.png",
  },
  {
    title: "An toàn đã được công bố",
    description: "Sản phẩm đạt chuẩn Bộ Y tế, công bố chất lượng rõ ràng và truy xuất đầy đủ.",
    image: "/B%e1%ba%a3ng%20gi%c3%a1%20m%c3%a1y%20l%e1%bb%8dc%20n%c6%b0%e1%bb%9bc%20VITA%20PLUS.png",
  },
]

const highlights = [
  {
    icon: Sparkles,
    title: "Công nghệ độc quyền",
    description: "Chuẩn Thiên Hương Biotech với 12 bằng sáng chế quốc tế đang nộp hồ sơ.",
  },
  {
    icon: ShieldCheck,
    title: "Tài liệu minh bạch",
    description: "Cung cấp đầy đủ chứng nhận công bố, kiểm định vi sinh và hóa lý.",
  },
]

export default function Benefits() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-20 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 md:py-32">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-blue-50/70 to-transparent dark:from-blue-500/10" />
      <div className="container relative z-10 space-y-12">
        <div className="text-center space-y-4">
          <Badge className="inline-flex items-center gap-2 bg-emerald-100/80 px-3 py-1 text-emerald-700 backdrop-blur dark:bg-emerald-900/50 dark:text-emerald-200">
            Dòng nước chăm sóc toàn diện
          </Badge>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
            6 lợi ích nổi bật của Vita Plus
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-slate-600 dark:text-slate-300">
            Công nghệ sinh học kết hợp điện trường từ hóa tạo nên nguồn nước giàu ion bạc, giúp bảo vệ sức khỏe và tái tạo năng lượng sống mỗi ngày.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr,0.8fr]">
          <div className="grid gap-6 md:grid-cols-2">
            {benefits.map((benefit) => (
              <Card
                key={benefit.title}
                className="group relative overflow-hidden border border-emerald-100/80 bg-white/80 p-5 shadow-md shadow-emerald-500/10 transition hover:-translate-y-1 hover:shadow-xl dark:border-emerald-500/20 dark:bg-slate-900/70"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-emerald-100/30 opacity-0 transition group-hover:opacity-100 dark:from-emerald-500/10 dark:to-transparent" />
                <div className="relative flex flex-col gap-4">
                  <div className="relative h-36 overflow-hidden rounded-2xl border border-white/40 bg-slate-100/50 dark:border-slate-800/50 dark:bg-slate-900/50">
                    <Image src={benefit.image} alt={benefit.title} fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{benefit.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="relative flex flex-col justify-between gap-6 overflow-hidden border border-emerald-200/70 bg-emerald-50/70 p-8 shadow-lg shadow-emerald-500/10 dark:border-emerald-500/30 dark:bg-emerald-500/10">
            <div className="absolute -right-32 top-16 size-64 rounded-full bg-emerald-300/30 blur-3xl dark:bg-emerald-500/20" />
            <div className="relative space-y-6">
              <h3 className="text-2xl font-semibold text-emerald-900 dark:text-emerald-100">Tài liệu & kiểm định</h3>
              <ul className="space-y-4">
                {highlights.map((highlight) => (
                  <li key={highlight.title} className="flex gap-3 text-left">
                    <div className="mt-1 rounded-full bg-white/80 p-2 shadow-sm dark:bg-slate-900/60">
                      <highlight.icon className="size-5 text-emerald-600 dark:text-emerald-300" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{highlight.title}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-300">{highlight.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <Button
              asChild
              size="lg"
              className="relative z-10 h-12 rounded-full bg-emerald-600 text-base font-semibold shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400"
            >
              <a href="/H%C6%AF%E1%BB%9ANG%20D%E1%BA%AAN%20S%E1%BB%AC%20D%E1%BB%A4NG%20%26%20V%E1%BA%ACC%20H%C3%80NH%20M%C3%81Y%20L%E1%BB%8CC%20N%C6%AF%E1%BB%9AC.docx" download className="flex items-center gap-2">
                Tải hướng dẫn sử dụng
                <Download className="size-4" />
              </a>
            </Button>
          </Card>
        </div>
      </div>
    </section>
  )
}
