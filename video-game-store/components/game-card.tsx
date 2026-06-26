"use client"

import Image from "next/image"
import { Star, Plus, Check } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart/cart-provider"
import { formatPrice, type Game } from "@/lib/games"
import { cn } from "@/lib/utils"

const tagStyles: Record<string, string> = {
  Nuevo: "bg-accent text-accent-foreground",
  Oferta: "bg-destructive text-primary-foreground",
  Popular: "bg-primary text-primary-foreground",
}

export function GameCard({ game }: { game: Game }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(game)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-[0_0_40px_-10px_var(--color-primary)]">
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={game.image || "/placeholder.svg"}
          alt={`Portada de ${game.title}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

        <div className="absolute left-3 top-3 flex gap-2">
          <span className="rounded-full bg-background/80 px-2.5 py-1 text-xs font-semibold text-foreground backdrop-blur">
            {game.category}
          </span>
        </div>
        {game.tag && (
          <span
            className={cn(
              "absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-bold",
              tagStyles[game.tag],
            )}
          >
            {game.tag}
          </span>
        )}

        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-background/80 px-2.5 py-1 text-xs font-semibold backdrop-blur">
          <Star className="size-3.5 fill-accent text-accent" />
          {game.rating}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="font-heading text-lg font-bold leading-tight text-balance">
            {game.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {game.description}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap gap-1.5">
          {game.platforms.map((p) => (
            <span
              key={p}
              className="rounded-md border border-border px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground"
            >
              {p}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-col">
            {game.oldPrice && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(game.oldPrice)}
              </span>
            )}
            <span className="text-lg font-bold text-primary">
              {formatPrice(game.price)}
            </span>
          </div>
          <Button
            size="lg"
            onClick={handleAdd}
            className="h-10 px-4 font-semibold"
          >
            {added ? (
              <>
                <Check className="size-4" /> Anadido
              </>
            ) : (
              <>
                <Plus className="size-4" /> Comprar
              </>
            )}
          </Button>
        </div>
      </div>
    </article>
  )
}
