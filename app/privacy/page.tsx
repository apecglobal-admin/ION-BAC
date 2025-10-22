import Header from "@/components/header"
import Footer from "@/components/footer"

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Header />
      <main className="container py-20 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">Privacy Policy</h1>

        <div className="prose dark:prose-invert max-w-none space-y-6 text-slate-600 dark:text-slate-400">
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">Data Collection</h2>
            <p>
              We collect personal information only when you voluntarily provide it through our contact forms or
              inquiries. This information is used solely to respond to your requests and improve our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">Data Protection</h2>
            <p>
              Your personal information is protected with industry-standard security measures. We do not share your data
              with third parties without your consent, except as required by law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">Cookies</h2>
            <p>
              Our website uses cookies to enhance user experience and analyze website traffic. You can control cookie
              settings through your browser preferences.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">Contact Us</h2>
            <p>
              If you have questions about our privacy practices, please contact us at 1900 3165 or through our contact
              form.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
