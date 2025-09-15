import { Header } from "@/components/header"
import { ProductGrid } from "@/components/product-grid"
import { Hero } from "@/components/hero"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <section className="container mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>
          <ProductGrid />
        </section>
      </main>
      <Footer />
    </div>
  )
}
