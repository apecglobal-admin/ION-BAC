"use client"

import Image from "next/image"
import { ArrowLeft, ArrowRight, CircleCheck, Droplets, Shield } from "lucide-react"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const productSlides = [
  {
    title: "Máy lọc Vita Plus 5 tầng",
    description:
      "Hệ thống 5 lõi kết hợp màng UF và bạc ion Ag+ duy trì các chỉ số hóa lý trong giới hạn QCVN 01:2009/BYT.",
    image: "/may loc nuoc 02.png",
    specs: [
      "Tiền lọc PP - than hoạt tính - UF - Ag+ - tái khoáng",
      "Lưu lượng phù hợp nhu cầu gia đình 4-6 người",
      "Nồng độ Ag+ được kiểm soát ≤ 0.05 mg/L",
    ],
  },
  {
    title: "Bình trữ nước Vita Plus",
    description:
      "Bình trữ kín với vật liệu đạt chuẩn thực phẩm giúp duy trì chất lượng nước và hạn chế tái nhiễm khuẩn.",
    image: "/may lọc nuoc 01.png",
    specs: [
      "Dung tích 10L cho sinh hoạt hằng ngày",
      "Vật liệu không chứa BPA, dễ vệ sinh",
      "Van xả và khóa an toàn chống rò rỉ",
    ],
  },
  {
    title: "Bộ chai Vita Plus",
    description:
      "Chai nước di động giúp mang theo nguồn nước đã xử lý, giữ khoáng và bạc ion ổn định trong ngày dài.",
    image: "/Standee chai nước VITA PLUS.png",
    specs: [
      "Dung tích 500ml tiện dụng",
      "Vật liệu không chứa BPA, phù hợp tiếp xúc thực phẩm",
      "Nắp kín hạn chế tái nhiễm khuẩn",
    ],
  },
]

const assurances = [
  {
    icon: CircleCheck,
    title: "Bảo hành 36 tháng",
    description: "Đội ngũ kỹ thuật chuyên trách trên toàn quốc, cam kết xử lý sự cố trong 48 giờ.",
  },
  {
    icon: Shield,
    title: "Bảo hiểm trách nhiệm",
    description: "Được bảo hiểm trách nhiệm sản phẩm lên đến 3 tỷ đồng bởi đối tác Bảo Việt.",
  },
  {
    icon: Droplets,
    title: "Chăm sóc định kỳ",
    description: "Nhắc lịch thay lõi, kiểm tra vi sinh và tinh chỉnh điện cực theo tiêu chuẩn của hãng.",
  },
]

export default function ProductsShowcase() {
  return (
    <section id="products" className="relative overflow-hidden bg-slate-50 py-20 dark:bg-slate-950 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),transparent_60%)]" />
      <div className="container relative z-10 space-y-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4">
            <Badge className="inline-flex items-center gap-2 bg-blue-100/80 px-3 py-1 text-blue-700 backdrop-blur dark:bg-blue-900/40 dark:text-blue-200">
              Dòng thiết bị
            </Badge>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
              Thiết kế chuẩn sinh học cho gia đình hiện đại
            </h2>
            <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              Từ thiết bị lọc nước tại điểm đến vật dụng mang theo, Vita Plus mang đến trải nghiệm đồng bộ, tối ưu chất lượng nước và phong cách sống của người dùng.
            </p>
          </div>
        </div>

        <Carousel className="group relative">
          <div className="flex items-center justify-end gap-3 pb-6 md:absolute md:right-8 md:top-8 md:pb-0">
            <CarouselPrevious className="hidden size-10 items-center justify-center rounded-full border border-white/50 bg-white/80 text-slate-600 shadow-md transition hover:bg-white md:flex dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200">
              <ArrowLeft className="size-4" />
              <span className="sr-only">Sản phẩm trước</span>
            </CarouselPrevious>
            <CarouselNext className="hidden size-10 items-center justify-center rounded-full border border-white/50 bg-white/80 text-slate-600 shadow-md transition hover:bg-white md:flex dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200">
              <ArrowRight className="size-4" />
              <span className="sr-only">Sản phẩm tiếp theo</span>
            </CarouselNext>
          </div>
          <CarouselContent className="-ml-2 md:-ml-4">
            {/* slides */}
            {productSlides.map((slide) => (
              <CarouselItem key={slide.title} className="pl-2 md:basis-1/2 md:pl-4 lg:basis-1/3">
                <Card className="relative flex h-full flex-col overflow-hidden border border-white/60 bg-white/90 p-5 shadow-lg shadow-blue-500/10 backdrop-blur transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800/70 dark:bg-slate-900/80">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-100/80 bg-slate-100/70 dark:border-slate-800/70 dark:bg-slate-900/70">
                    <Image src={slide.image} alt={slide.title} fill className="object-contain" />
                  </div>
                  <div className="mt-6 space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{slide.title}</h3>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{slide.description}</p>
                    </div>
                    <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                      {slide.specs.map((spec) => (
                        <li key={spec} className="flex items-center gap-2">
                          <span className="size-1.5 rounded-full bg-blue-500" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                    <Button size="sm" className="rounded-full bg-blue-600 px-4 text-sm font-medium shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400">
                      Nhận báo giá
                    </Button>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/80 text-slate-600 shadow-lg transition hover:bg-white dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 md:hidden">
            <ArrowLeft className="size-4" />
          </CarouselPrevious>
          <CarouselNext className="absolute right-4 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/80 text-slate-600 shadow-lg transition hover:bg-white dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 md:hidden">
            <ArrowRight className="size-4" />
          </CarouselNext>
        </Carousel>

        <div className="grid gap-4 md:grid-cols-3">
          {assurances.map((assurance) => (
            <Card
              key={assurance.title}
              className="flex items-start gap-4 border border-blue-100/70 bg-white/80 p-5 shadow-md shadow-blue-500/10 dark:border-blue-500/20 dark:bg-slate-900/70"
            >
              <div className="rounded-2xl bg-blue-100/80 p-3 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200">
                <assurance.icon className="size-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{assurance.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{assurance.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}