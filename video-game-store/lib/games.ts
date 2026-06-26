export type Category =
  | "Accion"
  | "RPG"
  | "Aventura"
  | "Carreras"
  | "Terror"
  | "Estrategia"
  | "Deportes"
  | "Indie"

export interface Game {
  id: string
  title: string
  category: Category
  price: number
  oldPrice?: number
  rating: number
  image: string
  description: string
  platforms: string[]
  featured?: boolean
  tag?: "Nuevo" | "Oferta" | "Popular"
}

export const categories: { label: Category; emoji?: string }[] = [
  { label: "Accion" },
  { label: "RPG" },
  { label: "Aventura" },
  { label: "Carreras" },
  { label: "Terror" },
  { label: "Estrategia" },
  { label: "Deportes" },
  { label: "Indie" },
]

export const games: Game[] = [
  {
    id: "neon-warfare",
    title: "Neon Warfare",
    category: "Accion",
    price: 59.99,
    oldPrice: 79.99,
    rating: 4.8,
    image: "/games/neon-warfare.png",
    description:
      "Shooter futurista en una metropolis cyberpunk. Lucha por el control de la ciudad en intensos combates llenos de adrenalina.",
    platforms: ["PC", "PS5", "Xbox"],
    featured: true,
    tag: "Oferta",
  },
  {
    id: "shadow-realm",
    title: "Shadow Realm",
    category: "RPG",
    price: 49.99,
    rating: 4.9,
    image: "/games/shadow-realm.png",
    description:
      "Un RPG de fantasia oscura donde dominas la magia arcana para enfrentar antiguas amenazas en un mundo en ruinas.",
    platforms: ["PC", "PS5"],
    featured: true,
    tag: "Popular",
  },
  {
    id: "velocity-x",
    title: "Velocity X",
    category: "Carreras",
    price: 39.99,
    oldPrice: 54.99,
    rating: 4.6,
    image: "/games/velocity-x.png",
    description:
      "Velocidad pura en autopistas de neon. Personaliza tu bolido y compite contra rivales de todo el mundo.",
    platforms: ["PC", "PS5", "Switch"],
    tag: "Oferta",
  },
  {
    id: "last-survivor",
    title: "Last Survivor",
    category: "Terror",
    price: 44.99,
    rating: 4.7,
    image: "/games/last-survivor.png",
    description:
      "Survival horror postapocaliptico. Administra recursos, escapa de criaturas y sobrevive a la noche eterna.",
    platforms: ["PC", "Xbox"],
    featured: true,
    tag: "Nuevo",
  },
  {
    id: "galaxy-conquest",
    title: "Galaxy Conquest",
    category: "Estrategia",
    price: 34.99,
    rating: 4.5,
    image: "/games/galaxy-conquest.png",
    description:
      "Construye tu imperio estelar, comanda flotas y conquista la galaxia en este epico juego de estrategia espacial.",
    platforms: ["PC"],
    tag: "Popular",
  },
  {
    id: "pixel-quest",
    title: "Pixel Quest",
    category: "Indie",
    price: 14.99,
    oldPrice: 24.99,
    rating: 4.8,
    image: "/games/pixel-quest.png",
    description:
      "Un encantador plataformas indie con arte pixel. Explora bosques magicos y resuelve ingeniosos puzzles.",
    platforms: ["PC", "Switch"],
    tag: "Oferta",
  },
  {
    id: "champions-league",
    title: "Champions League FC",
    category: "Deportes",
    price: 54.99,
    rating: 4.4,
    image: "/games/champions-league.png",
    description:
      "El simulador de futbol mas realista. Lleva a tu equipo a la gloria en ligas y torneos internacionales.",
    platforms: ["PC", "PS5", "Xbox", "Switch"],
    tag: "Nuevo",
  },
  {
    id: "dragon-saga",
    title: "Dragon Saga",
    category: "Aventura",
    price: 59.99,
    rating: 4.9,
    image: "/games/dragon-saga.png",
    description:
      "Una aventura de mundo abierto epica. Explora vastos paisajes, doma dragones y descubre antiguos secretos.",
    platforms: ["PC", "PS5", "Xbox"],
    featured: true,
    tag: "Popular",
  },
  {
    id: "cyber-arena",
    title: "Cyber Arena",
    category: "Accion",
    price: 0,
    rating: 4.3,
    image: "/games/cyber-arena.png",
    description:
      "Shooter de arena competitivo free-to-play. Demuestra tu habilidad en partidas multijugador frenenticas.",
    platforms: ["PC", "PS5", "Xbox"],
    tag: "Nuevo",
  },
  {
    id: "midnight-streets",
    title: "Midnight Streets",
    category: "Carreras",
    price: 49.99,
    oldPrice: 64.99,
    rating: 4.6,
    image: "/games/midnight-streets.png",
    description:
      "Mundo abierto de carreras callejeras. Derrapa por la ciudad bajo la lluvia y conviertete en leyenda nocturna.",
    platforms: ["PC", "PS5"],
    tag: "Oferta",
  },
  {
    id: "eternal-throne",
    title: "Eternal Throne",
    category: "RPG",
    price: 64.99,
    rating: 4.8,
    image: "/games/eternal-throne.png",
    description:
      "RPG medieval de fantasia. Reclama el trono, gestiona tu reino y forja alianzas en un mundo lleno de intrigas.",
    platforms: ["PC", "PS5", "Xbox"],
    tag: "Popular",
  },
  {
    id: "haunted-manor",
    title: "Haunted Manor",
    category: "Terror",
    price: 29.99,
    oldPrice: 39.99,
    rating: 4.5,
    image: "/games/haunted-manor.png",
    description:
      "Explora una mansion encantada llena de secretos y fantasmas. Resuelve el misterio antes de que sea tarde.",
    platforms: ["PC", "Switch"],
    tag: "Oferta",
  },
]

export const formatPrice = (price: number) =>
  price === 0 ? "Gratis" : `$${price.toFixed(2)}`
