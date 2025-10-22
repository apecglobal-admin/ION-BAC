"use client"

import Image from "next/image"
import { ArrowDownToLine, FileCheck, FileText } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const documents = [
  {
    title: "Bản tự công bố sản phẩm",
    description: "Tài liệu theo Nghị định 15/2018/NĐ-CP chứng nhận an toàn và tiêu chuẩn chất lượng của Vita Plus.",
    image: "/2.%20BAN%20TU%20CONG%20BO%20SAN%20PHAM_.jpg",
    file: "/2.%20BAN%20TU%20CONG%20BO%20SAN%20PHAM_.jpg",
    type: "Chứng nhận",
  },
  {
    title: "Bảng giá máy lọc Vita Plus",
    description: "Thông tin giá bán, chính sách bảo hành và dịch vụ hậu mãi chính thức của Thiên Hương Biotech.",
    image: "/B%E1%BA%A3ng%20gi%C3%A1%20m%C3%A1y%20l%E1%BB%8Dc%20n%C6%B0%E1%BB%9Bc%20VITA%20PLUS.png",
    file: "/B%E1%BA%A3ng%20gi%C3%A1%20m%C3%A1y%20l%E1%BB%8Dc%20n%C6%B0%E1%BB%9Bc%20VITA%20PLUS.png",
    type: "Tài liệu thương mại",
  },
  {
    title: "Poster Ion Bạc",
    description: "Tổng quan khoa học về cơ chế ion bạc Ag+ và các chỉ số kiểm nghiệm theo chuẩn quốc tế.",
    image: "/Ion%20b%E1%BA%A1c%20(2m4%20x%201m65).png",
    file: "/Ion%20b%E1%BA%A1c%20(2m4%20x%201m65).png",
    type: "Infographic",
  },
]

export default function Publications() {
  return (
    <section id="publications" className="relative overflow-hidden bg-white py-20 dark:bg-slate-950 md:py-32">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-blue-100/60 via-transparent to-transparent dark:from-blue-500/10" />
      <div className="container relative z-10 space-y-12">
        <div className="text-center space-y-4">
          <Badge className="inline-flex items-center gap-2 bg-blue-100/80 px-3 py-1 text-blue-700 backdrop-blur dark:bg-blue-900/40 dark:text-blue-200">
            <FileCheck className="size-4" />
            Công bố & chứng nhận
          </Badge>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
            Minh bạch toàn bộ hồ sơ pháp lý
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-slate-600 dark:text-slate-300">
            Thiên Hương Biotechnology cam kết cung cấp đầy đủ tài liệu kiểm định, công bố chất lượng và tài liệu kỹ thuật để đối tác và khách hàng an tâm triển khai.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {documents.map((doc) => (
            <Card
              key={doc.title}
              className="group flex h-full flex-col overflow-hidden border border-blue-100/70 bg-white/90 shadow-lg shadow-blue-500/10 transition hover:-translate-y-1 hover:shadow-xl dark:border-blue-500/20 dark:bg-slate-900/80"
            >
              <div className="relative h-52 overflow-hidden border-b border-blue-100/60 bg-slate-100/60 dark:border-slate-800/60 dark:bg-slate-900/60">
                <Image src={doc.image} alt={doc.title} fill className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <div className="space-y-2">
                  <Badge className="w-fit bg-blue-50 text-blue-600 dark:bg-blue-500/20 dark:text-blue-200">{doc.type}</Badge>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{doc.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{doc.description}</p>
                </div>
                <div className="mt-auto flex flex-wrap gap-3">
                  <Button
                    asChild
                    size="sm"
                    className="rounded-full bg-blue-600 px-4 text-sm font-medium shadow-blue-600/30 transition hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
                  >
                    <a href={doc.file} download className="flex items-center gap-2">
                      Tải xuống
                      <ArrowDownToLine className="size-4" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="rounded-full border border-blue-100 bg-white/70 px-4 text-sm font-medium text-blue-600 transition hover:border-blue-200 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-blue-300"
                  >
                    <a href={doc.file} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                      Xem nhanh
                      <FileText className="size-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}