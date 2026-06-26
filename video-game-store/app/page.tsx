import { CartProvider } from "@/components/cart/cart-provider"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Marquee } from "@/components/marquee"
import { CategoryShowcase } from "@/components/category-showcase"
import { Featured } from "@/components/featured"
import { Catalog } from "@/components/catalog"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <main>
          <Hero />
          <Marquee />
          <CategoryShowcase />
          <Featured />
          <Catalog />
        </main>
        <SiteFooter />
      </div>
      <CartDrawer />
    </CartProvider>
  )
}
