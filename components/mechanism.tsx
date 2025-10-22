"use client"

import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

const phases = [
  {
    title: "Tiền xử lý sinh học",
    description:
      "Nguồn nước đi qua lớp vi khuẩn có lợi được kích hoạt, đánh thức cấu trúc phân tử trước khi đưa vào buồng ion hóa.",
    image: "/Ion%20bac%2001.png",
    accent: "from-blue-500/80 to-cyan-400/70",
  },
  {
    title: "Điện trường từ hóa",
    description:
      "Buồng cảm ứng đa cực tạo ra điện trường xoắn, tác động lên ion bạc Ag+ giúp phân bố đồng đều và ổn định trong dòng nước.",
    image: "/Ion%20bac%2002.png",
    accent: "from-violet-500/80 to-blue-500/70",
  },
  {
    title: "Tái khoáng vi lượng",
    description:
      "Khoáng tự nhiên được bổ sung chuẩn xác theo tỷ lệ Thiên Hương, cân bằng pH và tăng khả năng hydrat hóa.",
    image: "/chai%20vitaplus%201.png",
    accent: "from-emerald-500/80 to-teal-400/70",
  },
  {
    title: "Ổn định cấu trúc",
    description:
      "Quá trình làm lạnh mềm kết hợp cộng hưởng từ trường giúp nước giữ được trạng thái giàu năng lượng trong 72 giờ.",
    image: "/chai%20vitaplus%202.png",
    accent: "from-cyan-500/80 to-blue-400/70",
  },
]

export default function Mechanism() {
  return (
    <section id="technology" className="relative overflow-hidden bg-slate-50 py-20 dark:bg-slate-950 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.18),transparent_60%)] dark:bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.15),transparent_60%)]" />
      <div className="container relative z-10 space-y-12">
        <div className="text-center space-y-4">
          <Badge className="inline-flex gap-2 bg-white/80 px-3 py-1 text-blue-700 shadow-sm backdrop-blur dark:bg-slate-900/60 dark:text-blue-200">
            Cốt lõi công nghệ
          </Badge>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
            Chuỗi quy trình sinh học Vita Plus
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-slate-600 dark:text-slate-300">
            Mỗi giọt nước đều trải qua 4 pha chuẩn hóa theo tiêu chuẩn Thiên Hương Biotechnology, đảm bảo an toàn, tinh khiết và giàu năng lượng sống.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {phases.map((phase) => (
            <Card
              key={phase.title}
              className="group relative overflow-hidden border-slate-200/70 bg-white/80 p-6 shadow-lg shadow-blue-500/10 backdrop-blur transition hover:shadow-xl dark:border-slate-800/70 dark:bg-slate-900/70"
            >
              <div className="absolute -right-36 top-1/2 size-72 -translate-y-1/2 rounded-full bg-gradient-to-br opacity-30 blur-3xl transition group-hover:opacity-60 dark:opacity-20" />
              <div className="relative flex flex-col gap-5 pr-2">
                <div className="flex items-center gap-4">
                  <div className="relative size-16 overflow-hidden rounded-2xl border border-white/60 bg-gradient-to-br from-white/70 via-blue-100/60 to-white/20 p-2 shadow-md dark:border-slate-800/60 dark:from-slate-900/40 dark:via-blue-500/10 dark:to-slate-900/10">
                    <Image src={phase.image} alt={phase.title} fill className="object-contain" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-500 dark:text-blue-300">
                      Phase
                    </p>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white lg:text-xl">{phase.title}</h3>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{phase.description}</p>
                <div
                  className={`h-1 w-24 rounded-full bg-gradient-to-r ${phase.accent}`}
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
