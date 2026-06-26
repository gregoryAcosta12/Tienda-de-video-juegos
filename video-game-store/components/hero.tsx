import Image from "next/image"
import { Sparkles, ArrowRight } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const stats = [
  { value: "500+", label: "Juegos" },
  { value: "8", label: "Categorias" },
  { value: "24/7", label: "Soporte" },
]

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/hero-bg.png"
          alt=""
          fill
          priority
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      {/* glow blobs */}
      <div className="pointer-events-none absolute -left-20 top-10 size-72 rounded-full bg-primary/30 blur-3xl animate-glow" />
      <div className="pointer-events-none absolute -right-10 bottom-0 size-80 rounded-full bg-accent/20 blur-3xl animate-glow" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <Sparkles className="size-4" />
            Nuevos lanzamientos cada semana
          </span>

          <h1 className="mt-6 font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Tu proxima <span className="text-primary">aventura</span> empieza
            aqui
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Descubre los mejores videojuegos al mejor precio. Accion, RPG,
            terror, carreras y mucho mas. Compra facil, juega ya.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#catalogo"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 px-6 text-base font-semibold",
              )}
            >
              Explorar catalogo
              <ArrowRight className="size-5" />
            </a>
            <a
              href="#destacados"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 px-6 text-base font-semibold",
              )}
            >
              Ver destacados
            </a>
          </div>

          <dl className="mt-12 flex gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-heading text-3xl font-extrabold text-primary">
                  {s.value}
                </dt>
                <dd className="text-sm text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
