import Header from "@/components/header"
import Hero from "@/components/hero"
import Publications from "@/components/publications"
import Mechanism from "@/components/mechanism"
import ProductsShowcase from "@/components/products-showcase"
import Benefits from "@/components/benefits"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Header />
      <main className="space-y-0">
        <Hero />
        <Publications />
        <Mechanism />
        <ProductsShowcase />
        <Benefits />
      </main>
      <Footer />
    </div>
  )
}
