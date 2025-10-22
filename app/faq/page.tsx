import Header from "@/components/header"
import Footer from "@/components/footer"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function FAQ() {
  const faqs = [
    {
      question: "Công nghệ ion bạc hoạt động như thế nào?",
      answer:
        "Ion bạc (Ag+) có tính chất kháng khuẩn tự nhiên giúp loại bỏ vi khuẩn, virus và nấm mà không cần hóa chất khắc nghiệt. Quá trình ion hóa tạo ra một lớp bảo vệ trong nước.",
    },
    {
      question: "Nước Vita Plus có an toàn để uống hàng ngày không?",
      answer:
        "Có, nước Vita Plus hoàn toàn an toàn để uống hàng ngày. Nó đã được kiểm tra và chứng nhận bởi NSF và đáp ứng tất cả các tiêu chuẩn chất lượng nước quốc tế.",
    },
    {
      question: "Vita Plus bổ sung những khoáng chất nào vào nước?",
      answer:
        "Vita Plus bổ sung các khoáng chất thiết yếu bao gồm Canxi (Ca), Magiê (Mg), Kali (K) và Natri (Na) để tạo nước cân bằng, giàu khoáng chất.",
    },
    {
      question: "Tôi nên thay lõi lọc bao lâu một lần?",
      answer:
        "Việc thay lõi lọc phụ thuộc vào lượng nước sử dụng và chất lượng nước. Thông thường, lõi lọc trước nên được thay mỗi 3-6 tháng, và lõi lọc chính mỗi 12 tháng.",
    },
    {
      question: "Vita Plus có thể loại bỏ tất cả các chất ô nhiễm không?",
      answer:
        "Vita Plus loại bỏ 99,9% các chất ô nhiễm bao gồm vi khuẩn, virus, kim loại nặng, clo và các chất độc hại khác thông qua lọc đa tầng.",
    },
    {
      question: "Mức pH của nước Vita Plus là bao nhiêu?",
      answer: "Nước Vita Plus duy trì mức pH cân bằng từ 7,0-8,5, tối ưu cho sức khỏe và hydration của con người.",
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Header />
      <main className="container py-20">
        <div className="space-y-12 max-w-3xl mx-auto">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Câu Hỏi Thường Gặp</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              Tìm câu trả lời cho các câu hỏi phổ biến về công nghệ ion hóa nước Vita Plus.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-slate-200 dark:border-slate-800">
                <AccordionTrigger className="text-left hover:text-blue-600 dark:hover:text-blue-400">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 dark:text-slate-400">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </main>
      <Footer />
    </div>
  )
}
