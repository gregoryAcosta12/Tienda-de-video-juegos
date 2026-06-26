import {
  Swords,
  Sparkles,
  Compass,
  Car,
  Ghost,
  Brain,
  Trophy,
  Gamepad,
  type LucideIcon,
} from "lucide-react"
import { categories, games, type Category } from "@/lib/games"

const icons: Record<Category, LucideIcon> = {
  Accion: Swords,
  RPG: Sparkles,
  Aventura: Compass,
  Carreras: Car,
  Terror: Ghost,
  Estrategia: Brain,
  Deportes: Trophy,
  Indie: Gamepad,
}

export function CategoryShowcase() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="text-sm font-semibold text-primary">
          Encuentra tu estilo
        </span>
        <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
          Explora por categoria
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {categories.map(({ label }) => {
          const Icon = icons[label]
          const count = games.filter((g) => g.category === label).length
          return (
            <a
              key={label}
              href="#catalogo"
              className="group flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-5 text-center transition-all hover:-translate-y-1 hover:border-primary/60 hover:bg-secondary"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-6" />
              </span>
              <span className="text-sm font-semibold">{label}</span>
              <span className="text-xs text-muted-foreground">
                {count} {count === 1 ? "juego" : "juegos"}
              </span>
            </a>
          )
        })}
      </div>
    </section>
  )
}
