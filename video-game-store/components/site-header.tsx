"use client"

import { Gamepad2, ShoppingCart, Search, Menu, X } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart/cart-provider"

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Catalogo", href: "#catalogo" },
  { label: "Destacados", href: "#destacados" },
  { label: "Ofertas", href: "#catalogo" },
]

export function SiteHeader() {
  const { count, openCart } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Gamepad2 className="size-5" />
          </span>
          <span className="font-heading text-lg font-extrabold tracking-tight">
            Venta de <span className="text-primary">Juegos</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label="Buscar"
            className="hidden sm:inline-flex"
            onClick={() => {
              document
                .getElementById("catalogo")
                ?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            <Search className="size-5" />
          </Button>

          <Button
            variant="secondary"
            size="lg"
            onClick={openCart}
            className="relative h-10 px-3 font-semibold"
            aria-label="Abrir carrito"
          >
            <ShoppingCart className="size-5" />
            <span className="hidden sm:inline">Carrito</span>
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                {count}
              </span>
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon-lg"
            className="md:hidden"
            aria-label="Menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-border bg-background px-4 py-2 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
