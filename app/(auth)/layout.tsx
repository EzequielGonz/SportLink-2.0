import Link from "next/link"
import { Zap } from "lucide-react"

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel — Branding */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0d0d0d 0%, #111a00 50%, #0d0d0d 100%)",
        }}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hexagons" x="0" y="0" width="56" height="100" patternUnits="userSpaceOnUse" patternTransform="scale(1)">
                <polygon points="28,0 56,16 56,50 28,66 0,50 0,16" fill="none" stroke="#aaff00" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hexagons)" />
          </svg>
        </div>

        {/* Glow */}
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-lime/10 rounded-full blur-3xl" />

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-lime flex items-center justify-center lime-glow">
            <Zap className="w-6 h-6 text-lime-foreground fill-current" />
          </div>
          <span className="font-bold text-2xl text-foreground">
            Sport<span className="text-lime">Link</span>
          </span>
        </Link>

        {/* Tagline */}
        <div className="relative z-10 space-y-6">
          <div className="space-y-3">
            <h1 className="text-5xl font-black text-foreground leading-tight text-balance">
              El fútbol comienza <span className="text-lime lime-text-glow">aquí.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
              La plataforma profesional para futbolistas, clubes, selecciones y scouts. Conecta con el mundo del fútbol y reinventa los fichajes.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { value: "50K+", label: "Jugadores" },
              { value: "800+", label: "Clubes" },
              { value: "120+", label: "Países" },
            ].map(({ value, label }) => (
              <div key={label} className="rounded-xl bg-surface/50 border border-border p-4 text-center backdrop-blur-sm">
                <p className="text-2xl font-black text-lime lime-text-glow">{value}</p>
                <p className="text-xs text-muted-foreground mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <div className="relative z-10">
          <blockquote className="text-sm text-muted-foreground italic">
            &ldquo;SportLink me ayudó a conseguir mi primer contrato profesional en Europa.&rdquo;
          </blockquote>
          <p className="text-xs text-lime font-semibold mt-1">— Mateo Ríos, Extremo · CA Huracán</p>
        </div>
      </div>

      {/* Right panel — Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12">
        {/* Mobile logo */}
        <Link href="/" className="flex items-center gap-2 mb-8 lg:hidden">
          <div className="w-8 h-8 rounded-lg bg-lime flex items-center justify-center">
            <Zap className="w-4 h-4 text-lime-foreground fill-current" />
          </div>
          <span className="font-bold text-xl text-foreground">
            Sport<span className="text-lime">Link</span>
          </span>
        </Link>
        {children}
      </div>
    </div>
  )
}
