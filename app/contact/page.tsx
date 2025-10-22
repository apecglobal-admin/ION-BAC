"use client"

import type React from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { useState } from "react"
import { Phone, Mail, MapPin } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setFormData({ name: "", email: "", phone: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Header />
      <main className="container py-20">
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Liên Hệ Với Chúng Tôi</h1>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                Có câu hỏi về Vita Plus? Chúng tôi ở đây để giúp. Liên hệ với chúng tôi ngay hôm nay để yêu cầu demo
                hoặc tìm hiểu thêm.
              </p>
            </div>

            <div className="space-y-6">
              <Card className="p-6 border-slate-200 dark:border-slate-800">
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">Điện Thoại</h3>
                    <p className="text-slate-600 dark:text-slate-400">1900 3165</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-slate-200 dark:border-slate-800">
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">Email</h3>
                    <p className="text-slate-600 dark:text-slate-400">info@ionbac.com</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-slate-200 dark:border-slate-800">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">Địa Chỉ</h3>
                    <p className="text-slate-600 dark:text-slate-400">Số 4, Lê Tuấn Mậu, Phường 13, Quận 6, TP.HCM</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div>
            <Card className="p-8 border-slate-200 dark:border-slate-800">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Gửi Tin Nhắn</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Họ và Tên</label>
                  <Input
                    type="text"
                    placeholder="Nhập tên của bạn"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="border-slate-200 dark:border-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Email</label>
                  <Input
                    type="email"
                    placeholder="Nhập email của bạn"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="border-slate-200 dark:border-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Số Điện Thoại</label>
                  <Input
                    type="tel"
                    placeholder="Nhập số điện thoại"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="border-slate-200 dark:border-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">Tin Nhắn</label>
                  <Textarea
                    placeholder="Nhập tin nhắn của bạn"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="border-slate-200 dark:border-slate-800 min-h-32"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  Gửi Tin Nhắn
                </Button>

                {submitted && (
                  <div className="p-4 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200 rounded-lg text-sm">
                    Cảm ơn bạn! Chúng tôi sẽ liên hệ lại sớm nhất.
                  </div>
                )}
              </form>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
