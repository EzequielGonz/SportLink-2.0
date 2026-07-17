export type AccountType = "player" | "club" | "national_team" | "scout" | "fan"

export type Position =
  | "Portero"
  | "Defensa Central"
  | "Lateral Derecho"
  | "Lateral Izquierdo"
  | "Mediocampista Defensivo"
  | "Mediocampista Central"
  | "Mediocampista Ofensivo"
  | "Extremo Derecho"
  | "Extremo Izquierdo"
  | "Delantero Centro"
  | "Segundo Delantero"

export type FootPreference = "Derecho" | "Izquierdo" | "Ambidiestro"

export interface Player {
  id: string
  type: "player"
  name: string
  username: string
  avatar: string
  coverImage: string
  position: Position
  age: number
  nationality: string
  nationalityFlag: string
  currentClub: string | null
  preferredFoot: FootPreference
  height: number
  weight: number
  available: boolean
  stats: {
    matches: number
    goals: number
    assists: number
    yellowCards: number
    redCards: number
    rating: number
  }
  skills: string[]
  bio: string
  followers: number
  following: number
  connections: number
  careerHistory: CareerEntry[]
  verified: boolean
}

export interface Club {
  id: string
  type: "club" | "national_team"
  name: string
  username: string
  avatar: string
  coverImage: string
  country: string
  countryFlag: string
  league?: string
  founded: number
  stadium?: string
  coach: string
  followers: number
  bio: string
  openPositions: OpenPosition[]
  squad: string[]
  verified: boolean
  trophies?: number
}

export interface Scout {
  id: string
  type: "scout"
  name: string
  username: string
  avatar: string
  coverImage: string
  agency: string
  country: string
  specialization: string[]
  bio: string
  followers: number
  following: number
  verified: boolean
}

export interface Fan {
  id: string
  type: "fan"
  name: string
  username: string
  avatar: string
  bio: string
  followers: number
  following: number
  favoriteClub: string
}

export interface CareerEntry {
  club: string
  clubLogo?: string
  period: string
  matches: number
  goals: number
}

export interface OpenPosition {
  id: string
  position: Position
  description: string
  salary?: string
  contract: string
  urgent: boolean
  postedAt: string
}

export interface Post {
  id: string
  authorId: string
  authorName: string
  authorUsername: string
  authorAvatar: string
  authorType: AccountType
  authorVerified: boolean
  content: string
  image?: string
  video?: string
  likes: number
  comments: number
  shares: number
  likedByMe: boolean
  createdAt: string
  tags?: string[]
}

export interface Message {
  id: string
  senderId: string
  content: string
  createdAt: string
  read: boolean
}

export interface Conversation {
  id: string
  participantId: string
  participantName: string
  participantAvatar: string
  participantType: AccountType
  participantVerified: boolean
  lastMessage: string
  lastMessageAt: string
  unread: number
  messages: Message[]
}

export interface JobOffer {
  id: string
  clubId: string
  clubName: string
  clubAvatar: string
  clubCountry: string
  position: Position
  title: string
  description: string
  requirements: string[]
  salary?: string
  contract: string
  location: string
  postedAt: string
  applicants: number
  urgent: boolean
  type: "offer" | "trial" | "loan"
}

export interface Notification {
  id: string
  type: "like" | "comment" | "follow" | "job_offer" | "connection" | "mention" | "transfer"
  actorName: string
  actorAvatar: string
  actorUsername: string
  content: string
  read: boolean
  createdAt: string
  link?: string
}

// ─── PLAYERS ────────────────────────────────────────────────────────────────

export const mockPlayers: Player[] = [
  {
    id: "p1",
    type: "player",
    name: "Mateo Ríos",
    username: "mateorios10",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=mateorios&backgroundColor=1a1a1a",
    coverImage: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=900&q=80",
    position: "Extremo Derecho",
    age: 19,
    nationality: "Argentina",
    nationalityFlag: "🇦🇷",
    currentClub: "CA Huracán",
    preferredFoot: "Izquierdo",
    height: 176,
    weight: 70,
    available: true,
    stats: { matches: 34, goals: 12, assists: 9, yellowCards: 3, redCards: 0, rating: 7.8 },
    skills: ["Regate", "Velocidad", "Disparo", "Centro", "Presión alta"],
    bio: "Extremo ofensivo con explosividad y visión de juego. Buscando dar el salto a Europa. Sueño con jugar en la Champions League.",
    followers: 12400,
    following: 340,
    connections: 186,
    careerHistory: [
      { club: "CA Huracán", period: "2023–Presente", matches: 34, goals: 12 },
      { club: "Huracán Reserva", period: "2022–2023", matches: 22, goals: 8 },
    ],
    verified: true,
  },
  {
    id: "p2",
    type: "player",
    name: "Kofi Mensah",
    username: "kofimensah7",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=kofimensah&backgroundColor=1a1a1a",
    coverImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=80",
    position: "Mediocampista Central",
    age: 21,
    nationality: "Ghana",
    nationalityFlag: "🇬🇭",
    currentClub: "Asante Kotoko SC",
    preferredFoot: "Derecho",
    height: 182,
    weight: 76,
    available: true,
    stats: { matches: 41, goals: 6, assists: 14, yellowCards: 5, redCards: 0, rating: 8.1 },
    skills: ["Distribución", "Pressing", "Dribbling", "Liderazgo", "Visión"],
    bio: "Mediocampista completo con gran técnica y capacidad de lectura del juego. Referente en el mediocampo de Ghana Sub-23.",
    followers: 8900,
    following: 210,
    connections: 134,
    careerHistory: [
      { club: "Asante Kotoko SC", period: "2022–Presente", matches: 41, goals: 6 },
      { club: "King Faisal Babes", period: "2021–2022", matches: 18, goals: 3 },
    ],
    verified: true,
  },
  {
    id: "p3",
    type: "player",
    name: "Luca Ferrante",
    username: "lucaferrante9",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=lucaferrante&backgroundColor=1a1a1a",
    coverImage: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&q=80",
    position: "Delantero Centro",
    age: 20,
    nationality: "Italia",
    nationalityFlag: "🇮🇹",
    currentClub: "US Sassuolo",
    preferredFoot: "Derecho",
    height: 185,
    weight: 79,
    available: false,
    stats: { matches: 28, goals: 18, assists: 4, yellowCards: 4, redCards: 1, rating: 8.4 },
    skills: ["Definición", "Juego aéreo", "Movilidad", "Control", "Fuerza"],
    bio: "Delantero centro con instinto goleador innato. Mejor anotador de la Serie B la temporada pasada. Destino: Serie A.",
    followers: 31000,
    following: 180,
    connections: 290,
    careerHistory: [
      { club: "US Sassuolo", period: "2023–Presente", matches: 28, goals: 18 },
      { club: "Modena FC", period: "2022–2023", matches: 30, goals: 14 },
      { club: "Juventus Primavera", period: "2021–2022", matches: 25, goals: 11 },
    ],
    verified: true,
  },
  {
    id: "p4",
    type: "player",
    name: "Sofía Vidal",
    username: "sofiavidal11",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=sofiavidal&backgroundColor=1a1a1a",
    coverImage: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=900&q=80",
    position: "Extremo Izquierdo",
    age: 22,
    nationality: "España",
    nationalityFlag: "🇪🇸",
    currentClub: "Real Madrid Femenino",
    preferredFoot: "Derecho",
    height: 168,
    weight: 62,
    available: false,
    stats: { matches: 38, goals: 15, assists: 17, yellowCards: 2, redCards: 0, rating: 8.7 },
    skills: ["Velocidad", "Centro", "Regate", "Presión", "Trabajo en equipo"],
    bio: "Extremo técnica y rápida. Titular en Real Madrid Femenino e internacional con la Selección Española. Apasionada del fútbol desde los 5 años.",
    followers: 56200,
    following: 420,
    connections: 310,
    careerHistory: [
      { club: "Real Madrid Femenino", period: "2022–Presente", matches: 38, goals: 15 },
      { club: "Atlético de Madrid Fem.", period: "2020–2022", matches: 48, goals: 18 },
    ],
    verified: true,
  },
  {
    id: "p5",
    type: "player",
    name: "Yusuf Al-Rashid",
    username: "yusufar4",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=yusufar&backgroundColor=1a1a1a",
    coverImage: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=900&q=80",
    position: "Defensa Central",
    age: 23,
    nationality: "Marruecos",
    nationalityFlag: "🇲🇦",
    currentClub: "Wydad AC",
    preferredFoot: "Derecho",
    height: 190,
    weight: 85,
    available: true,
    stats: { matches: 44, goals: 3, assists: 2, yellowCards: 7, redCards: 1, rating: 7.6 },
    skills: ["Marcaje", "Juego aéreo", "Salida con balón", "Anticipación", "Liderazgo"],
    bio: "Defensa central físico y técnico. Campeón de la CAF Champions League 2024. Sueño jugar en Europa y representar a Marruecos en el Mundial.",
    followers: 15700,
    following: 290,
    connections: 178,
    careerHistory: [
      { club: "Wydad AC", period: "2022–Presente", matches: 44, goals: 3 },
      { club: "FUS Rabat", period: "2020–2022", matches: 36, goals: 1 },
    ],
    verified: false,
  },
  {
    id: "p6",
    type: "player",
    name: "Jae-won Park",
    username: "jaewonpark8",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=jaewon&backgroundColor=1a1a1a",
    coverImage: "https://images.unsplash.com/photo-1511886929837-354d827aae26?w=900&q=80",
    position: "Mediocampista Ofensivo",
    age: 20,
    nationality: "Corea del Sur",
    nationalityFlag: "🇰🇷",
    currentClub: "Jeonbuk FC",
    preferredFoot: "Ambidiestro",
    height: 178,
    weight: 72,
    available: true,
    stats: { matches: 29, goals: 9, assists: 12, yellowCards: 2, redCards: 0, rating: 8.0 },
    skills: ["Creatividad", "Pase largo", "Visión", "Disparo lejano", "Técnica"],
    bio: "Mediocampista creativo con talento natural. Jugador del año K-League 2024. Mi ídolo es Son Heung-min.",
    followers: 22100,
    following: 310,
    connections: 204,
    careerHistory: [
      { club: "Jeonbuk FC", period: "2023–Presente", matches: 29, goals: 9 },
      { club: "Jeonbuk Sub-21", period: "2022–2023", matches: 20, goals: 7 },
    ],
    verified: true,
  },
]

// ─── CLUBS ───────────────────────────────────────────────────────────────────

export const mockClubs: Club[] = [
  {
    id: "c1",
    type: "club",
    name: "FC Barcelona B",
    username: "fcbarcelonaB",
    avatar: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg",
    coverImage: "https://images.unsplash.com/photo-1677477360015-5dab41e0a46d?w=900&q=80",
    country: "España",
    countryFlag: "🇪🇸",
    league: "Primera RFEF",
    founded: 1899,
    stadium: "Estadi Johan Cruyff",
    coach: "Rafa Márquez",
    followers: 142000,
    bio: "El filial del FC Barcelona. Cantera que ha dado jugadores de clase mundial. Buscamos talentos para nuestro proyecto 2025-2026.",
    openPositions: [
      {
        id: "op1",
        position: "Extremo Izquierdo",
        description: "Buscamos extremo izquierdo con velocidad y capacidad de 1vs1",
        salary: "€3,000–5,000/mes",
        contract: "2 años",
        urgent: true,
        postedAt: "2025-07-10",
      },
      {
        id: "op2",
        position: "Mediocampista Defensivo",
        description: "Perfil físico con buena salida de balón",
        salary: "€2,500–4,000/mes",
        contract: "1 año + opción",
        urgent: false,
        postedAt: "2025-07-08",
      },
    ],
    squad: ["p1", "p3"],
    verified: true,
    trophies: 0,
  },
  {
    id: "c2",
    type: "club",
    name: "AFC Ajax",
    username: "afcajax",
    avatar: "https://upload.wikimedia.org/wikipedia/en/7/79/Ajax_Amsterdam.svg",
    coverImage: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=900&q=80",
    country: "Países Bajos",
    countryFlag: "🇳🇱",
    league: "Eredivisie",
    founded: 1900,
    stadium: "Johan Cruyff Arena",
    coach: "Francesco Farioli",
    followers: 89000,
    bio: "Ajax Amsterdam, cuna del fútbol total. Desarrollamos los mejores talentos del mundo. Siempre innovando, siempre ganando.",
    openPositions: [
      {
        id: "op3",
        position: "Delantero Centro",
        description: "Delantero joven (máx 21 años) para reforzar el frente ofensivo",
        salary: "€4,000–7,000/mes",
        contract: "3 años",
        urgent: true,
        postedAt: "2025-07-12",
      },
    ],
    squad: ["p2", "p6"],
    verified: true,
    trophies: 36,
  },
  {
    id: "c3",
    type: "club",
    name: "RB Leipzig",
    username: "rbleipzig",
    avatar: "https://upload.wikimedia.org/wikipedia/en/0/04/RB_Leipzig_2014_logo.svg",
    coverImage: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=900&q=80",
    country: "Alemania",
    countryFlag: "🇩🇪",
    league: "Bundesliga",
    founded: 2009,
    stadium: "Red Bull Arena",
    coach: "Marco Rose",
    followers: 67000,
    bio: "Club de alto rendimiento y análisis de datos. Apostamos por jóvenes con potencial. El mejor lugar para crecer como futbolista profesional.",
    openPositions: [
      {
        id: "op4",
        position: "Defensa Central",
        description: "Defensa central de máximo 22 años, buena salida con balón",
        salary: "€5,000–9,000/mes",
        contract: "2 años",
        urgent: false,
        postedAt: "2025-07-05",
      },
      {
        id: "op5",
        position: "Lateral Derecho",
        description: "Lateral ofensivo con buen rendimiento en juego aéreo",
        salary: "€4,500–7,000/mes",
        contract: "2 años",
        urgent: true,
        postedAt: "2025-07-14",
      },
    ],
    squad: ["p5"],
    verified: true,
    trophies: 4,
  },
  {
    id: "c4",
    type: "club",
    name: "Colo-Colo",
    username: "colocolo",
    avatar: "https://upload.wikimedia.org/wikipedia/commons/0/06/Escudo_del_Club_Social_y_Deportivo_Colo-Colo.svg",
    coverImage: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=900&q=80",
    country: "Chile",
    countryFlag: "🇨🇱",
    league: "Primera División de Chile",
    founded: 1925,
    stadium: "Estadio Monumental",
    coach: "Jorge Almirón",
    followers: 44000,
    bio: "El equipo más grande de Chile. Catapultamos talentos sudamericanos al mundo. Orgullo popular, pasión sin límites.",
    openPositions: [
      {
        id: "op6",
        position: "Mediocampista Ofensivo",
        description: "Mediocampista creativo para liderar el juego en el último tercio",
        salary: "CLP $3.000.000–5.000.000/mes",
        contract: "1 año + renovación",
        urgent: false,
        postedAt: "2025-07-01",
      },
    ],
    squad: [],
    verified: true,
    trophies: 33,
  },
  {
    id: "c5",
    type: "club",
    name: "Sporting CP",
    username: "sportingcp",
    avatar: "https://upload.wikimedia.org/wikipedia/en/5/58/Sporting_CP.svg",
    coverImage: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&q=80",
    country: "Portugal",
    countryFlag: "🇵🇹",
    league: "Primeira Liga",
    founded: 1906,
    stadium: "Estádio José Alvalade",
    coach: "Rúben Amorim",
    followers: 73000,
    bio: "Academia de fútbol reconocida mundialmente. De nuestra academia han salido Cristiano Ronaldo, Luís Figo y más. Buscamos el próximo crack.",
    openPositions: [],
    squad: ["p4"],
    verified: true,
    trophies: 19,
  },
]

// ─── NATIONAL TEAMS ──────────────────────────────────────────────────────────

export const mockNationalTeams: Club[] = [
  {
    id: "nt1",
    type: "national_team",
    name: "Argentina Sub-20",
    username: "argentina_sub20",
    avatar: "https://upload.wikimedia.org/wikipedia/commons/1/1a/24px-Flag_of_Argentina.svg.png",
    coverImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=80",
    country: "Argentina",
    countryFlag: "🇦🇷",
    founded: 1893,
    coach: "Javier Mascherano",
    followers: 220000,
    bio: "Selección Argentina Sub-20. Campeones del mundo, semillero de futuras estrellas. #VamosArgentina",
    openPositions: [
      {
        id: "nt-op1",
        position: "Extremo Derecho",
        description: "Convocatoria abierta para Extremo Derecho. Sudamericano Sub-20 2026.",
        contract: "Convocatoria temporal",
        urgent: true,
        postedAt: "2025-07-15",
      },
    ],
    squad: ["p1"],
    verified: true,
    trophies: 6,
  },
  {
    id: "nt2",
    type: "national_team",
    name: "Ghana Sub-23",
    username: "ghana_sub23",
    avatar: "https://upload.wikimedia.org/wikipedia/commons/1/19/Flag_of_Ghana.svg",
    coverImage: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=900&q=80",
    country: "Ghana",
    countryFlag: "🇬🇭",
    founded: 1957,
    coach: "Ibrahim Tanko",
    followers: 89000,
    bio: "Las Estrellas Negras Sub-23. Talento africano que conquista el mundo.",
    openPositions: [],
    squad: ["p2"],
    verified: true,
    trophies: 0,
  },
  {
    id: "nt3",
    type: "national_team",
    name: "Italia Sub-21",
    username: "italia_sub21",
    avatar: "https://upload.wikimedia.org/wikipedia/en/0/03/Flag_of_Italy.svg",
    coverImage: "https://images.unsplash.com/photo-1511886929837-354d827aae26?w=900&q=80",
    country: "Italia",
    countryFlag: "🇮🇹",
    founded: 1910,
    coach: "Carmine Nunziata",
    followers: 134000,
    bio: "Azzurrini Sub-21. La cantera de la Nazionale. Eurocopa Sub-21 2025 en el horizonte.",
    openPositions: [],
    squad: ["p3"],
    verified: true,
    trophies: 5,
  },
]

// ─── SCOUTS ──────────────────────────────────────────────────────────────────

export const mockScouts: Scout[] = [
  {
    id: "s1",
    type: "scout",
    name: "Carlos Domínguez",
    username: "carlosdom_scout",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=carlosdom&backgroundColor=1a1a1a",
    coverImage: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=900&q=80",
    agency: "Elite Soccer Agency",
    country: "España",
    specialization: ["Extremos", "Mediocampistas ofensivos"],
    bio: "Ojeador con 15 años de experiencia. He descubierto a más de 30 jugadores que hoy juegan en las 5 grandes ligas.",
    followers: 4200,
    following: 890,
    verified: true,
  },
]

// ─── POSTS ───────────────────────────────────────────────────────────────────

export const mockPosts: Post[] = [
  {
    id: "post1",
    authorId: "p3",
    authorName: "Luca Ferrante",
    authorUsername: "lucaferrante9",
    authorAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=lucaferrante&backgroundColor=1a1a1a",
    authorType: "player",
    authorVerified: true,
    content:
      "18 goles en mi primera temporada completa en el fútbol profesional. Gracias a todos los que creyeron en mí cuando nadie lo hacía. El camino no termina aquí. Solo empieza. ⚡️",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700&q=80",
    likes: 4821,
    comments: 312,
    shares: 87,
    likedByMe: false,
    createdAt: "2025-07-15T14:30:00Z",
    tags: ["#goles", "#SerieB", "#sueños"],
  },
  {
    id: "post2",
    authorId: "c2",
    authorName: "AFC Ajax",
    authorUsername: "afcajax",
    authorAvatar: "https://upload.wikimedia.org/wikipedia/en/7/79/Ajax_Amsterdam.svg",
    authorType: "club",
    authorVerified: true,
    content:
      "Buscamos un Delantero Centro de hasta 21 años para reforzar nuestra plantilla en la Eredivisie. Contrato de 3 años. Si tienes el perfil, postúlate ahora en SportLink. El fútbol total sigue vivo.",
    likes: 2310,
    comments: 189,
    shares: 441,
    likedByMe: false,
    createdAt: "2025-07-14T09:00:00Z",
    tags: ["#fichajes", "#Ajax", "#Eredivisie"],
  },
  {
    id: "post3",
    authorId: "p1",
    authorName: "Mateo Ríos",
    authorUsername: "mateorios10",
    authorAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=mateorios&backgroundColor=1a1a1a",
    authorType: "player",
    authorVerified: true,
    content:
      "Primer entrenamiento de pretemporada completado. Este año el objetivo es claro: dar el salto a Europa. La cabeza y el cuerpo listos. Vamos.",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=700&q=80",
    likes: 1890,
    comments: 97,
    shares: 34,
    likedByMe: true,
    createdAt: "2025-07-13T08:00:00Z",
    tags: ["#pretemporada", "#Argentina"],
  },
  {
    id: "post4",
    authorId: "p4",
    authorName: "Sofía Vidal",
    authorUsername: "sofiavidal11",
    authorAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=sofiavidal&backgroundColor=1a1a1a",
    authorType: "player",
    authorVerified: true,
    content:
      "El fútbol femenino está creciendo a un ritmo increíble. Hoy firmamos contratos profesionales que antes eran impensables. A todas las niñas que sueñan con ser futbolistas: vuestra hora está llegando.",
    likes: 8920,
    comments: 456,
    shares: 1230,
    likedByMe: false,
    createdAt: "2025-07-12T19:00:00Z",
    tags: ["#futbolfemenino", "#RealMadrid", "#Inspiración"],
  },
  {
    id: "post5",
    authorId: "nt1",
    authorName: "Argentina Sub-20",
    authorUsername: "argentina_sub20",
    authorAvatar: "https://upload.wikimedia.org/wikipedia/commons/1/1a/24px-Flag_of_Argentina.svg.png",
    authorType: "national_team",
    authorVerified: true,
    content:
      "CONVOCATORIA OFICIAL: La selección Argentina Sub-20 llama a su primera lista para la preparación del Sudamericano 2026. Los mejores talentos de una nueva generación. Orgullo celeste y blanco.",
    likes: 12400,
    comments: 890,
    shares: 2340,
    likedByMe: false,
    createdAt: "2025-07-11T12:00:00Z",
    tags: ["#Argentina", "#Sub20", "#Sudamericano"],
  },
  {
    id: "post6",
    authorId: "p2",
    authorName: "Kofi Mensah",
    authorUsername: "kofimensah7",
    authorAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=kofimensah&backgroundColor=1a1a1a",
    authorType: "player",
    authorVerified: true,
    content:
      "14 asistencias esta temporada y muchos dicen que no soy el mejor mediocampista de Ghana. Dejad que el campo hable. Trabajando en silencio, brillando en el estadio.",
    likes: 3210,
    comments: 145,
    shares: 67,
    likedByMe: false,
    createdAt: "2025-07-10T16:00:00Z",
    tags: ["#Ghana", "#AsanteKotoko", "#talento"],
  },
  {
    id: "post7",
    authorId: "s1",
    authorName: "Carlos Domínguez",
    authorUsername: "carlosdom_scout",
    authorAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=carlosdom&backgroundColor=1a1a1a",
    authorType: "scout",
    authorVerified: true,
    content:
      "Después de 3 semanas viajando por Sudamérica, puedo confirmar que la próxima generación de talentos latinoamericanos es absolutamente brutal. Los clubes europeos tienen que mover ficha ya. SportLink está cambiando la forma en que descubrimos jugadores.",
    likes: 1840,
    comments: 203,
    shares: 118,
    likedByMe: false,
    createdAt: "2025-07-09T11:00:00Z",
    tags: ["#scouting", "#talento", "#Sudamerica"],
  },
]

// ─── CONVERSATIONS ────────────────────────────────────────────────────────────

export const mockConversations: Conversation[] = [
  {
    id: "conv1",
    participantId: "c2",
    participantName: "AFC Ajax",
    participantAvatar: "https://upload.wikimedia.org/wikipedia/en/7/79/Ajax_Amsterdam.svg",
    participantType: "club",
    participantVerified: true,
    lastMessage: "Nos gustaría invitarte a realizar una prueba con el equipo sub-23.",
    lastMessageAt: "2025-07-15T10:30:00Z",
    unread: 2,
    messages: [
      { id: "m1", senderId: "c2", content: "Hola Mateo, hemos visto tu perfil en SportLink y estamos muy interesados en tu progresión.", createdAt: "2025-07-15T10:00:00Z", read: true },
      { id: "m2", senderId: "p1", content: "¡Gracias! Es un honor que Ajax se haya fijado en mí.", createdAt: "2025-07-15T10:15:00Z", read: true },
      { id: "m3", senderId: "c2", content: "Nos gustaría invitarte a realizar una prueba con el equipo sub-23.", createdAt: "2025-07-15T10:30:00Z", read: false },
    ],
  },
  {
    id: "conv2",
    participantId: "s1",
    participantName: "Carlos Domínguez",
    participantAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=carlosdom&backgroundColor=1a1a1a",
    participantType: "scout",
    participantVerified: true,
    lastMessage: "Tengo tres clubes europeos muy interesados en tu perfil.",
    lastMessageAt: "2025-07-14T17:00:00Z",
    unread: 1,
    messages: [
      { id: "m4", senderId: "s1", content: "Mateo, soy Carlos Domínguez de Elite Soccer Agency.", createdAt: "2025-07-14T16:00:00Z", read: true },
      { id: "m5", senderId: "s1", content: "Tengo tres clubes europeos muy interesados en tu perfil.", createdAt: "2025-07-14T17:00:00Z", read: false },
    ],
  },
  {
    id: "conv3",
    participantId: "p3",
    participantName: "Luca Ferrante",
    participantAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=lucaferrante&backgroundColor=1a1a1a",
    participantType: "player",
    participantVerified: true,
    lastMessage: "¡Cuándo vienes a Europa? Necesitamos jugar juntos.",
    lastMessageAt: "2025-07-13T22:00:00Z",
    unread: 0,
    messages: [
      { id: "m6", senderId: "p3", content: "Bro, vi tus goles esta semana. Nivel mundial.", createdAt: "2025-07-13T21:00:00Z", read: true },
      { id: "m7", senderId: "p1", content: "Gracias hermano! Tú también rompiéndola en Italia.", createdAt: "2025-07-13T21:30:00Z", read: true },
      { id: "m8", senderId: "p3", content: "¡Cuándo vienes a Europa? Necesitamos jugar juntos.", createdAt: "2025-07-13T22:00:00Z", read: true },
    ],
  },
  {
    id: "conv4",
    participantId: "c1",
    participantName: "FC Barcelona B",
    participantAvatar: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg",
    participantType: "club",
    participantVerified: true,
    lastMessage: "Te esperamos el próximo lunes para la prueba.",
    lastMessageAt: "2025-07-12T09:00:00Z",
    unread: 0,
    messages: [
      { id: "m9", senderId: "c1", content: "Hola, estamos siguiendo tu carrera desde hace varios meses.", createdAt: "2025-07-10T10:00:00Z", read: true },
      { id: "m10", senderId: "c1", content: "Te esperamos el próximo lunes para la prueba.", createdAt: "2025-07-12T09:00:00Z", read: true },
    ],
  },
]

// ─── JOB OFFERS ─────────────────────────────────────────────────────────────

export const mockJobOffers: JobOffer[] = [
  {
    id: "job1",
    clubId: "c2",
    clubName: "AFC Ajax",
    clubAvatar: "https://upload.wikimedia.org/wikipedia/en/7/79/Ajax_Amsterdam.svg",
    clubCountry: "Países Bajos",
    position: "Delantero Centro",
    title: "Delantero Centro Sub-21 — Plantilla Principal",
    description:
      "Ajax busca un delantero centro joven y hambriento para integrarse en el proyecto de la Eredivisie. Queremos un jugador con instinto goleador, buena técnica y disposición para presionar desde arriba. Será parte del primer equipo con opción de préstamo a medio plazo.",
    requirements: ["Máximo 21 años", "Mínimo 10 goles en liga nacional", "Buena salida con balón", "Disponibilidad inmediata"],
    salary: "€4,000–7,000/mes",
    contract: "3 años",
    location: "Ámsterdam, Países Bajos",
    postedAt: "2025-07-12T09:00:00Z",
    applicants: 47,
    urgent: true,
    type: "offer",
  },
  {
    id: "job2",
    clubId: "c1",
    clubName: "FC Barcelona B",
    clubAvatar: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg",
    clubCountry: "España",
    position: "Extremo Izquierdo",
    title: "Extremo Izquierdo — Barça Atlètic",
    description:
      "Barça Atlètic necesita refuerzo en la banda izquierda para la próxima temporada en Primera RFEF. Buscamos un jugador explosivo, con capacidad de desborde y sacrificio defensivo. El jugador tendrá acceso a las instalaciones del primer equipo.",
    requirements: ["18-23 años", "Alta velocidad y regate", "Disponibilidad para residir en Barcelona", "Idioma español o catalán valorable"],
    salary: "€3,000–5,000/mes",
    contract: "2 años",
    location: "Barcelona, España",
    postedAt: "2025-07-10T09:00:00Z",
    applicants: 82,
    urgent: true,
    type: "offer",
  },
  {
    id: "job3",
    clubId: "c3",
    clubName: "RB Leipzig",
    clubAvatar: "https://upload.wikimedia.org/wikipedia/en/0/04/RB_Leipzig_2014_logo.svg",
    clubCountry: "Alemania",
    position: "Defensa Central",
    title: "Defensa Central Joven — RB Leipzig Sub-23",
    description:
      "Buscamos un defensa central con mentalidad ganadora y gran proyección. RB Leipzig ofrece uno de los mejores entornos de desarrollo en Europa, con análisis de datos avanzado y coaching de élite. Contrato con opción de subir al primer equipo.",
    requirements: ["Máximo 22 años", "Altura mínima 183cm", "Buena salida de balón", "Disponible en agosto 2025"],
    salary: "€5,000–9,000/mes",
    contract: "2 años",
    location: "Leipzig, Alemania",
    postedAt: "2025-07-05T09:00:00Z",
    applicants: 34,
    urgent: false,
    type: "offer",
  },
  {
    id: "job4",
    clubId: "c5",
    clubName: "Sporting CP",
    clubAvatar: "https://upload.wikimedia.org/wikipedia/en/5/58/Sporting_CP.svg",
    clubCountry: "Portugal",
    position: "Mediocampista Ofensivo",
    title: "Prueba de Pretemporada — Sporting CP Academia",
    description:
      "Sporting CP abre convocatoria para prueba de pretemporada en la Academia. Buscamos talentos de entre 16 y 22 años en diferentes posiciones. Los seleccionados formarán parte del proyecto formativo más exitoso de Portugal.",
    requirements: ["16-22 años", "Cualquier posición ofensiva", "Disponibilidad 2 semanas agosto", "Pasaporte UE valorable"],
    contract: "Prueba + Contrato formativo potencial",
    location: "Alcochete, Portugal",
    postedAt: "2025-07-14T09:00:00Z",
    applicants: 156,
    urgent: false,
    type: "trial",
  },
  {
    id: "job5",
    clubId: "nt1",
    clubName: "Argentina Sub-20",
    clubAvatar: "https://upload.wikimedia.org/wikipedia/commons/1/1a/24px-Flag_of_Argentina.svg.png",
    clubCountry: "Argentina",
    position: "Extremo Derecho",
    title: "Convocatoria Extremo Derecho — Sub-20 Argentina",
    description:
      "La Selección Argentina Sub-20 convoca posibles candidatos para la banda derecha de cara al Sudamericano Sub-20 2026. Los jugadores que demuestren nivel podrán ser incluidos en la lista definitiva.",
    requirements: ["Nacionalidad Argentina", "Nacido en 2005 o posterior", "Jugar en liga profesional", "Disponibilidad octubre 2025"],
    contract: "Convocatoria temporal",
    location: "Buenos Aires, Argentina",
    postedAt: "2025-07-15T09:00:00Z",
    applicants: 24,
    urgent: true,
    type: "offer",
  },
  {
    id: "job6",
    clubId: "c4",
    clubName: "Colo-Colo",
    clubAvatar: "https://upload.wikimedia.org/wikipedia/commons/0/06/Escudo_del_Club_Social_y_Deportivo_Colo-Colo.svg",
    clubCountry: "Chile",
    position: "Mediocampista Ofensivo",
    title: "Mediocampista Creativo — Colo-Colo Primera División",
    description:
      "Colo-Colo busca un mediocampista creativo para reforzar el mediocampo de cara al segundo semestre. Contrato de 18 meses con posibilidad de cesión a clubes europeos socios.",
    requirements: ["Máximo 25 años", "Capacidad de último pase", "Experiencia en liga profesional sudamericana"],
    salary: "CLP $3.000.000–5.000.000/mes",
    contract: "18 meses",
    location: "Santiago, Chile",
    postedAt: "2025-07-01T09:00:00Z",
    applicants: 61,
    urgent: false,
    type: "offer",
  },
]

// ─── NOTIFICATIONS ───────────────────────────────────────────────────────────

export const mockNotifications: Notification[] = [
  {
    id: "n1",
    type: "job_offer",
    actorName: "AFC Ajax",
    actorAvatar: "https://upload.wikimedia.org/wikipedia/en/7/79/Ajax_Amsterdam.svg",
    actorUsername: "afcajax",
    content: "te ha enviado una oferta de fichaje para Delantero Centro",
    read: false,
    createdAt: "2025-07-15T10:30:00Z",
    link: "/jobs",
  },
  {
    id: "n2",
    type: "like",
    actorName: "Sofía Vidal",
    actorAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=sofiavidal&backgroundColor=1a1a1a",
    actorUsername: "sofiavidal11",
    content: "le dio me gusta a tu publicación",
    read: false,
    createdAt: "2025-07-15T09:00:00Z",
    link: "/feed",
  },
  {
    id: "n3",
    type: "follow",
    actorName: "Carlos Domínguez",
    actorAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=carlosdom&backgroundColor=1a1a1a",
    actorUsername: "carlosdom_scout",
    content: "empezó a seguirte",
    read: false,
    createdAt: "2025-07-14T17:00:00Z",
    link: "/profile/carlosdom_scout",
  },
  {
    id: "n4",
    type: "transfer",
    actorName: "FC Barcelona B",
    actorAvatar: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg",
    actorUsername: "fcbarcelonaB",
    content: "revisó tu perfil de fichaje",
    read: true,
    createdAt: "2025-07-14T09:00:00Z",
    link: "/jobs",
  },
  {
    id: "n5",
    type: "comment",
    actorName: "Kofi Mensah",
    actorAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=kofimensah&backgroundColor=1a1a1a",
    actorUsername: "kofimensah7",
    content: "comentó en tu publicación: «Golazo bro, sigue así»",
    read: true,
    createdAt: "2025-07-13T20:00:00Z",
    link: "/feed",
  },
  {
    id: "n6",
    type: "connection",
    actorName: "Luca Ferrante",
    actorAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=lucaferrante&backgroundColor=1a1a1a",
    actorUsername: "lucaferrante9",
    content: "aceptó tu solicitud de conexión",
    read: true,
    createdAt: "2025-07-12T15:00:00Z",
    link: "/profile/lucaferrante9",
  },
  {
    id: "n7",
    type: "mention",
    actorName: "Argentina Sub-20",
    actorAvatar: "https://upload.wikimedia.org/wikipedia/commons/1/1a/24px-Flag_of_Argentina.svg.png",
    actorUsername: "argentina_sub20",
    content: "te mencionó en una publicación",
    read: true,
    createdAt: "2025-07-11T12:00:00Z",
    link: "/feed",
  },
  {
    id: "n8",
    type: "job_offer",
    actorName: "Sporting CP",
    actorAvatar: "https://upload.wikimedia.org/wikipedia/en/5/58/Sporting_CP.svg",
    actorUsername: "sportingcp",
    content: "publicó una convocatoria de prueba que coincide con tu perfil",
    read: true,
    createdAt: "2025-07-10T11:00:00Z",
    link: "/jobs",
  },
]

// ─── CURRENT USER (logged in as Mateo Ríos) ──────────────────────────────────

export const currentUser: Player = mockPlayers[0]

export const allUsers = [
  ...mockPlayers,
  ...mockClubs,
  ...mockNationalTeams,
  ...mockScouts,
]
