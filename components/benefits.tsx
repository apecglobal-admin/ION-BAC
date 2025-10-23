"use client"

import Image from "next/image"
import { Download, ShieldCheck, Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const benefits = [
  {
    title: "Giảm tải vi khuẩn gây hại",
    description:
      "Ion bạc (Ag+) trong hệ thống Vita Plus đã được chứng minh khả năng ức chế vi sinh vật gây bệnh, giữ nước trong ngưỡng an toàn sử dụng hằng ngày.",
    image: "/Standee chai nước VITA PLUS.png",
  },
  {
    title: "Ổn định khoáng và vị nước",
    description:
      "Lõi lọc đa tầng kết hợp tái khoáng kiểm soát canxi, magie giúp cân bằng vị nước và hạn chế clo dư.",
    image: "/may loc nuoc 04.jpg",
  },
  {
    title: "Hạn chế oxy hóa bề mặt da",
    description:
      "Nguồn nước tinh khiết, không chứa clo và tạp chất oxi hóa mạnh hỗ trợ hàng rào bảo vệ da duy trì độ ẩm tự nhiên.",
    image: "/Ion bạc (2m4 x 1m65).png",
  },
  {
    title: "Hỗ trợ hệ tiêu hóa",
    description:
      "Nước đạt chuẩn vi sinh giúp duy trì hệ vi sinh đường ruột khỏe mạnh và tối ưu khả năng hấp thu dinh dưỡng.",
    image: "/may loc nuoc 02.png",
  },
  {
    title: "Bổ sung điện giải thiết yếu",
    description:
      "Khoáng vi lượng bổ sung được kiểm soát theo QCVN 01:2009/BYT, giúp bù điện giải tự nhiên sau vận động.",
    image: "/may lọc nuoc 03.png",
  },
  {
    title: "Hồ sơ kiểm nghiệm minh bạch",
    description:
      "Các báo cáo thử nghiệm hóa lý và vi sinh được công bố công khai, dễ dàng kiểm chứng khi cần.",
    image: "/Bảng giá máy lọc nước VITA PLUS.png",
  },
]

const highlights = [
  {
    icon: Sparkles,
    title: "Ứng dụng ion bạc Ag+",
    description: "Công nghệ bạc ion kết hợp màng UF tuân thủ giới hạn 0.05 mg/L Ag+ theo QCVN 01:2009/BYT.",
  },
  {
    icon: ShieldCheck,
    title: "Chứng từ kiểm định đầy đủ",
    description: "Đính kèm kết quả thử nghiệm lý hóa và vi sinh từ đơn vị kiểm định độc lập.",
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
