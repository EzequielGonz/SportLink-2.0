"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { AccountType } from "@/lib/mock-data"

const accountTypes: { type: AccountType; label: string; icon: string; description: string }[] = [
  { type: "player", label: "Jugador", icon: "⚽", description: "Soy futbolista" },
  { type: "club", label: "Club", icon: "🏟️", description: "Represento un club" },
  { type: "national_team", label: "Selección", icon: "🌍", description: "Soy selección nacional" },
  { type: "scout", label: "Scout", icon: "🔭", description: "Soy ojeador/agente" },
  { type: "fan", label: "Fan", icon: "📣", description: "Soy aficionado" },
]

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState<1 | 2>(1)
  const [selectedType, setSelectedType] = useState<AccountType | null>(null)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedType) return
    setStep(2)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !password) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1400))
    setLoading(false)
    router.push("/feed")
  }

  return (
    <div className="w-full max-w-md space-y-6">
      {/* Steps indicator */}
      <div className="flex items-center gap-3">
        {[1, 2].map((s) => (
          <div key={s} className="flex items-center gap-1.5">
            <div
              className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200",
                step >= s
                  ? "bg-lime text-lime-foreground lime-glow"
                  : "bg-surface-2 text-muted-foreground border border-border"
              )}
            >
              {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
            </div>
            {s < 2 && <div className={cn("h-px w-8 transition-all", step > s ? "bg-lime" : "bg-border")} />}
          </div>
        ))}
        <span className="text-xs text-muted-foreground ml-2">
          {step === 1 ? "Tipo de cuenta" : "Tus datos"}
        </span>
      </div>

      {step === 1 ? (
        <>
          <div>
            <h1 className="text-3xl font-black text-foreground">Únete a SportLink</h1>
            <p className="text-muted-foreground text-sm mt-1">¿Quién eres en el mundo del fútbol?</p>
          </div>

          <form onSubmit={handleNext} className="space-y-4">
            <div className="grid grid-cols-1 gap-2.5">
              {accountTypes.map(({ type, label, icon, description }) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-150",
                    selectedType === type
                      ? "border-lime bg-lime/10 lime-glow"
                      : "border-border bg-surface-2 hover:border-lime/40 hover:bg-surface-2/80"
                  )}
                  aria-pressed={selectedType === type}
                >
                  <span className="text-2xl">{icon}</span>
                  <div className="flex-1">
                    <p
                      className={cn(
                        "font-semibold text-sm",
                        selectedType === type ? "text-lime" : "text-foreground"
                      )}
                    >
                      {label}
                    </p>
                    <p className="text-xs text-muted-foreground">{description}</p>
                  </div>
                  {selectedType === type && (
                    <CheckCircle2 className="w-4 h-4 text-lime shrink-0" />
                  )}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={!selectedType}
              className="w-full flex items-center justify-center gap-2 bg-lime text-lime-foreground font-bold py-3 rounded-xl hover:bg-lime/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 lime-glow"
            >
              Continuar
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </>
      ) : (
        <>
          <div>
            <button
              onClick={() => setStep(1)}
              className="text-xs text-muted-foreground hover:text-lime transition-colors mb-3"
            >
              ← Cambiar tipo de cuenta
            </button>
            <h1 className="text-3xl font-black text-foreground">Crea tu perfil</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Registrándote como{" "}
              <span className="text-lime font-semibold">
                {accountTypes.find((a) => a.type === selectedType)?.label}
              </span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full name */}
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-sm font-medium text-foreground">
                Nombre completo
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre"
                  className="w-full bg-surface-2 border border-border rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-lime/50 focus:ring-1 focus:ring-lime/30 transition-all"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="reg-email" className="text-sm font-medium text-foreground">
                Correo electrónico
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="w-full bg-surface-2 border border-border rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-lime/50 focus:ring-1 focus:ring-lime/30 transition-all"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label htmlFor="reg-password" className="text-sm font-medium text-foreground">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  id="reg-password"
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 8 caracteres"
                  className="w-full bg-surface-2 border border-border rounded-xl pl-10 pr-10 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-lime/50 focus:ring-1 focus:ring-lime/30 transition-all"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPass ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <p className="text-[11px] text-muted-foreground">
              Al registrarte aceptas los{" "}
              <button className="text-lime hover:underline">Términos de Servicio</button> y la{" "}
              <button className="text-lime hover:underline">Política de Privacidad</button> de SportLink.
            </p>

            <button
              type="submit"
              disabled={loading || !name || !email || password.length < 8}
              className="w-full flex items-center justify-center gap-2 bg-lime text-lime-foreground font-bold py-3 rounded-xl hover:bg-lime/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 lime-glow"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Crear cuenta
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </>
      )}

      <p className="text-center text-sm text-muted-foreground">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="text-lime font-semibold hover:underline">
          Iniciar sesión
        </Link>
      </p>
    </div>
  )
}
