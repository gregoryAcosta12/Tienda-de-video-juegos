import { Truck, ShieldCheck, Zap, Headphones, Tag } from "lucide-react"

const perks = [
  { icon: Zap, text: "Entrega digital instantanea" },
  { icon: ShieldCheck, text: "Pagos 100% seguros" },
  { icon: Tag, text: "Ofertas todas las semanas" },
  { icon: Headphones, text: "Soporte 24/7" },
  { icon: Truck, text: "Activacion al instante" },
]

export function Marquee() {
  const row = [...perks, ...perks]
  return (
    <div className="overflow-hidden border-y border-border bg-primary/10 py-3">
      <div className="flex w-max animate-marquee items-center gap-10 px-5">
        {row.map((perk, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-2 text-sm font-medium text-foreground"
          >
            <perk.icon className="size-4 text-primary" />
            {perk.text}
          </span>
        ))}
      </div>
    </div>
  )
}
