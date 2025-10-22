import Header from "@/components/header"
import Footer from "@/components/footer"

export default function Legal() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Header />
      <main className="container py-20 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">Legal Notice</h1>

        <div className="prose dark:prose-invert max-w-none space-y-6 text-slate-600 dark:text-slate-400">
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">Company Information</h2>
            <p>
              Công ty Cổ Phần Nước Từ Trường Ion Bạc
              <br />
              Address: Số 4, Lê Tuấn Mậu, Phương 13, Quận 6, TP.HCM
              <br />
              Phone: 1900 3165
              <br />
              Business Registration: 0314135618
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">Product Certification</h2>
            <p>
              Vita Plus water ionization products are certified by NSF International and comply with all Vietnamese and
              international water quality standards. All products undergo rigorous testing and quality assurance
              procedures.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">Disclaimer</h2>
            <p>
              The information provided on this website is for educational purposes only and should not be considered
              medical advice. Consult with a healthcare professional before making any health-related decisions. Vita
              Plus products are designed to support general wellness and should not be used as a substitute for
              professional medical treatment.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">Intellectual Property</h2>
            <p>
              All content on this website, including text, images, and logos, is the property of Vita Plus and protected
              by copyright law. Unauthorized reproduction or distribution is prohibited.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
