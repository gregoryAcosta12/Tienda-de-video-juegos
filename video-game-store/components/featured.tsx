"use client"

import Image from "next/image"
import { Star, Plus, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart/cart-provider"
import { formatPrice, games } from "@/lib/games"

export function Featured() {
  const { addItem } = useCart()
  const featured = games.filter((g) => g.featured)

  return (
    <section
      id="destacados"
      className="relative border-y border-border bg-card/40 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm font-semibold text-accent">
          <Flame className="size-4" />
          Lo mas jugado
        </div>
        <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
          Juegos destacados
        </h2>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {featured.map((game, i) => (
            <article
              key={game.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card sm:flex-row"
            >
              <div className="relative aspect-video w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-48">
                <Image
                  src={game.image || "/placeholder.svg"}
                  alt={`Portada de ${game.title}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 200px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent sm:bg-gradient-to-r" />
              </div>

              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span className="rounded-full bg-secondary px-2 py-0.5">
                    {game.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="size-3.5 fill-accent text-accent" />
                    {game.rating}
                  </span>
                  <span className="text-primary">#{i + 1} en ventas</span>
                </div>

                <h3 className="font-heading text-xl font-bold">{game.title}</h3>
                <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {game.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                  <span className="font-heading text-2xl font-extrabold text-primary">
                    {formatPrice(game.price)}
                  </span>
                  <Button
                    size="lg"
                    onClick={() => addItem(game)}
                    className="h-10 px-4 font-semibold"
                  >
                    <Plus className="size-4" /> Anadir al carrito
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
