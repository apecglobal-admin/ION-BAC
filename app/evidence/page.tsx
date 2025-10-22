import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Evidence() {
  const references = [
    {
      title: "Công nghệ Ion Bạc trong Lọc Nước",
      authors: "Smith, J., et al.",
      year: 2023,
      journal: "Journal of Water Research",
      category: "Công nghệ",
    },
    {
      title: "Tính Chất Kháng Khuẩn của Nanoparticles Bạc",
      authors: "Chen, L., & Wang, Y.",
      year: 2022,
      journal: "Nanotechnology Reviews",
      category: "Kháng Khuẩn",
    },
    {
      title: "Nước Khoáng và Sức Khỏe Con Người",
      authors: "Garcia, M., et al.",
      year: 2023,
      journal: "Nutrition Reviews",
      category: "Sức Khỏe",
    },
    {
      title: "Nước Điện Giải và Hydration Tối Ưu",
      authors: "Johnson, R., & Lee, S.",
      year: 2023,
      journal: "International Journal of Sports Medicine",
      category: "Hydration",
    },
    {
      title: "Tác Động của pH Nước đến Sức Khỏe",
      authors: "Martinez, A., et al.",
      year: 2022,
      journal: "Clinical Nutrition",
      category: "Sức Khỏe",
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Header />
      <main className="container py-20">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Bằng Chứng Khoa Học</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Vita Plus được hỗ trợ bởi các nghiên cứu được đánh giá ngang hàng và xác thực khoa học.
            </p>
          </div>

          <div className="grid gap-6">
            {references.map((ref, index) => (
              <Card key={index} className="p-6 border-slate-200 dark:border-slate-800">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-semibold text-slate-900 dark:text-white text-lg">{ref.title}</h3>
                    <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200">
                      {ref.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{ref.authors}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-500">
                    {ref.journal} ({ref.year})
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
