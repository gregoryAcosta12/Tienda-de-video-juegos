import { Gamepad2, Globe, MessageCircle, Send, Rss } from "lucide-react"

const columns = [
  {
    title: "Tienda",
    links: ["Novedades", "Mas vendidos", "Ofertas", "Proximamente"],
  },
  {
    title: "Categorias",
    links: ["Accion", "RPG", "Aventura", "Terror"],
  },
  {
    title: "Ayuda",
    links: ["Centro de soporte", "Reembolsos", "Estado del servicio", "Contacto"],
  },
]

const socials = [Globe, MessageCircle, Send, Rss]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Gamepad2 className="size-5" />
              </span>
              <span className="font-heading text-lg font-extrabold">
                Venta de <span className="text-primary">Juegos</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Tu tienda de confianza para los mejores videojuegos. Precios
              increibles, entrega digital instantanea y un catalogo que crece
              cada semana.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Red social"
                  className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-heading text-sm font-bold">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#catalogo"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Venta de Juegos. Todos los derechos reservados.</p>
          <div className="flex gap-5">
            <a href="#" className="transition-colors hover:text-foreground">
              Privacidad
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Terminos
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
