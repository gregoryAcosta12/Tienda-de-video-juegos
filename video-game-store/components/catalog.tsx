"use client"

import { useMemo, useState } from "react"
import { Search, SlidersHorizontal } from "lucide-react"
import { GameCard } from "@/components/game-card"
import { categories, games, type Category } from "@/lib/games"
import { cn } from "@/lib/utils"

type Filter = Category | "Todos"

export function Catalog() {
  const [active, setActive] = useState<Filter>("Todos")
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    return games.filter((g) => {
      const matchCat = active === "Todos" || g.category === active
      const matchQuery = g.title.toLowerCase().includes(query.toLowerCase())
      return matchCat && matchQuery
    })
  }, [active, query])

  const filters: Filter[] = ["Todos", ...categories.map((c) => c.label)]

  return (
    <section id="catalogo" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="flex items-center gap-2 text-sm font-semibold text-primary">
              <SlidersHorizontal className="size-4" />
              Catalogo completo
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              Explora todos los juegos
            </h2>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar juego..."
              className="h-11 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                active === f
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-muted-foreground">
          No se encontraron juegos para tu busqueda.
        </p>
      )}
    </section>
  )
}
