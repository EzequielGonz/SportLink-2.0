"use client"

import { useState } from "react"
import {
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Briefcase,
  ChevronRight,
  CheckCircle2,
  Save,
  LogOut,
  Zap,
} from "lucide-react"
import { currentUser } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const sections = [
  { id: "profile", label: "Perfil deportivo", icon: User },
  { id: "privacy", label: "Privacidad y seguridad", icon: Shield },
  { id: "notifications", label: "Notificaciones", icon: Bell },
  { id: "appearance", label: "Apariencia", icon: Palette },
  { id: "language", label: "Idioma y región", icon: Globe },
  { id: "availability", label: "Disponibilidad", icon: Briefcase },
]

export default function SettingsPage() {
  const [active, setActive] = useState("profile")
  const [saved, setSaved] = useState(false)

  const [form, setForm] = useState({
    name: currentUser.name,
    bio: currentUser.bio,
    position: currentUser.position,
    available: currentUser.available,
    notifications_jobs: true,
    notifications_messages: true,
    notifications_likes: true,
    notifications_follows: true,
    profile_public: true,
    show_stats: true,
    language: "es",
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-xl border border-border bg-card px-5 py-5">
        <h1 className="text-2xl font-black text-foreground">Configuración</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Gestiona tu perfil, privacidad y preferencias de SportLink.</p>
      </div>

      <div className="flex gap-4 items-start">
        {/* Sidebar nav */}
        <nav className="w-56 shrink-0 rounded-xl border border-border bg-card overflow-hidden" aria-label="Secciones de configuración">
          <ul>
            {sections.map(({ id, label, icon: Icon }, idx) => (
              <li key={id}>
                <button
                  onClick={() => setActive(id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors text-left",
                    idx < sections.length - 1 && "border-b border-border",
                    active === id
                      ? "bg-lime/10 text-lime border-l-2 border-l-lime"
                      : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                  )}
                  aria-current={active === id ? "true" : undefined}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="flex-1 truncate">{label}</span>
                  <ChevronRight className={cn("w-3.5 h-3.5 shrink-0 transition-opacity", active === id ? "opacity-100" : "opacity-0")} />
                </button>
              </li>
            ))}
          </ul>

          <div className="p-3 border-t border-border">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
              <LogOut className="w-4 h-4" />
              Cerrar sesión
            </button>
          </div>
        </nav>

        {/* Content */}
        <div className="flex-1 min-w-0 rounded-xl border border-border bg-card overflow-hidden">
          {/* Profile section */}
          {active === "profile" && (
            <div>
              <div className="px-6 py-5 border-b border-border">
                <h2 className="font-bold text-foreground">Perfil deportivo</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Tu información pública en SportLink</p>
              </div>
              <div className="px-6 py-5 space-y-5">
                {/* Avatar preview */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full border-2 border-lime overflow-hidden lime-glow">
                    <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{currentUser.name}</p>
                    <p className="text-xs text-muted-foreground">@{currentUser.username}</p>
                    <button className="text-xs text-lime hover:underline mt-1">Cambiar foto de perfil</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Nombre completo">
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      className="w-full bg-surface-2 text-sm text-foreground px-3 py-2.5 rounded-lg border border-border focus:outline-none focus:border-lime/60 transition-colors placeholder:text-muted-foreground"
                    />
                  </Field>
                  <Field label="Posición principal">
                    <select
                      value={form.position}
                      onChange={(e) => setForm((p) => ({ ...p, position: e.target.value }))}
                      className="w-full bg-surface-2 text-sm text-foreground px-3 py-2.5 rounded-lg border border-border focus:outline-none focus:border-lime/60 transition-colors"
                    >
                      {["Portero","Defensa Central","Lateral Derecho","Lateral Izquierdo","Mediocampista Defensivo","Mediocampista Central","Mediocampista Ofensivo","Extremo Derecho","Extremo Izquierdo","Delantero Centro","Segundo Delantero"].map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Biografía">
                  <textarea
                    value={form.bio}
                    onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
                    rows={3}
                    className="w-full bg-surface-2 text-sm text-foreground px-3 py-2.5 rounded-lg border border-border focus:outline-none focus:border-lime/60 transition-colors resize-none placeholder:text-muted-foreground leading-relaxed"
                    maxLength={300}
                  />
                  <span className="text-[11px] text-muted-foreground">{form.bio.length}/300</span>
                </Field>

                <div className="flex items-center justify-between py-3 px-4 rounded-xl bg-surface-2 border border-border">
                  <div>
                    <p className="text-sm font-medium text-foreground">Disponible para fichar</p>
                    <p className="text-xs text-muted-foreground">Los clubes podrán contactarte directamente</p>
                  </div>
                  <button
                    onClick={() => setForm((p) => ({ ...p, available: !p.available }))}
                    className={cn(
                      "relative inline-flex w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none",
                      form.available ? "bg-lime" : "bg-surface border border-border"
                    )}
                    role="switch"
                    aria-checked={form.available}
                    aria-label="Disponibilidad para fichar"
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200",
                        form.available ? "translate-x-5" : "translate-x-0"
                      )}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Notifications section */}
          {active === "notifications" && (
            <div>
              <div className="px-6 py-5 border-b border-border">
                <h2 className="font-bold text-foreground">Notificaciones</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Controla qué notificaciones recibes</p>
              </div>
              <div className="divide-y divide-border">
                {[
                  { key: "notifications_jobs", label: "Ofertas de fichaje", desc: "Cuando un club o selección te envíe una oferta" },
                  { key: "notifications_messages", label: "Mensajes nuevos", desc: "Cuando recibas un mensaje directo" },
                  { key: "notifications_likes", label: "Me gustas y comentarios", desc: "Actividad en tus publicaciones" },
                  { key: "notifications_follows", label: "Nuevos seguidores", desc: "Cuando alguien empiece a seguirte" },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-foreground">{label}</p>
                      <p className="text-xs text-muted-foreground">{desc}</p>
                    </div>
                    <button
                      onClick={() => setForm((p) => ({ ...p, [key]: !p[key as keyof typeof form] }))}
                      className={cn(
                        "relative inline-flex w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none shrink-0",
                        form[key as keyof typeof form] ? "bg-lime" : "bg-surface border border-border"
                      )}
                      role="switch"
                      aria-checked={!!form[key as keyof typeof form]}
                      aria-label={label}
                    >
                      <span
                        className={cn(
                          "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200",
                          form[key as keyof typeof form] ? "translate-x-5" : "translate-x-0"
                        )}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Privacy section */}
          {active === "privacy" && (
            <div>
              <div className="px-6 py-5 border-b border-border">
                <h2 className="font-bold text-foreground">Privacidad y seguridad</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Controla quién puede ver tu información</p>
              </div>
              <div className="divide-y divide-border">
                {[
                  { key: "profile_public", label: "Perfil público", desc: "Cualquier usuario de SportLink puede ver tu perfil completo" },
                  { key: "show_stats", label: "Mostrar estadísticas", desc: "Las estadísticas deportivas son visibles en tu perfil" },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-foreground">{label}</p>
                      <p className="text-xs text-muted-foreground">{desc}</p>
                    </div>
                    <button
                      onClick={() => setForm((p) => ({ ...p, [key]: !p[key as keyof typeof form] }))}
                      className={cn(
                        "relative inline-flex w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none shrink-0",
                        form[key as keyof typeof form] ? "bg-lime" : "bg-surface border border-border"
                      )}
                      role="switch"
                      aria-checked={!!form[key as keyof typeof form]}
                      aria-label={label}
                    >
                      <span className={cn("absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200", form[key as keyof typeof form] ? "translate-x-5" : "translate-x-0")} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Appearance section */}
          {active === "appearance" && (
            <div>
              <div className="px-6 py-5 border-b border-border">
                <h2 className="font-bold text-foreground">Apariencia</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Personaliza el aspecto de SportLink</p>
              </div>
              <div className="px-6 py-6 space-y-4">
                <div className="flex items-center gap-3 p-4 rounded-xl border border-lime/30 bg-lime/5">
                  <div className="w-9 h-9 rounded-lg bg-lime/20 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-lime" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Modo Oscuro SportLink</p>
                    <p className="text-xs text-muted-foreground">Negro + Verde Lima — el único tema de la app</p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-lime ml-auto" />
                </div>
                <p className="text-xs text-muted-foreground">Más temas disponibles próximamente.</p>
              </div>
            </div>
          )}

          {/* Language section */}
          {active === "language" && (
            <div>
              <div className="px-6 py-5 border-b border-border">
                <h2 className="font-bold text-foreground">Idioma y región</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Configura el idioma de la plataforma</p>
              </div>
              <div className="px-6 py-5">
                <Field label="Idioma de la interfaz">
                  <select
                    value={form.language}
                    onChange={(e) => setForm((p) => ({ ...p, language: e.target.value }))}
                    className="w-full bg-surface-2 text-sm text-foreground px-3 py-2.5 rounded-lg border border-border focus:outline-none focus:border-lime/60 transition-colors"
                  >
                    <option value="es">Español</option>
                    <option value="en">English</option>
                    <option value="pt">Português</option>
                    <option value="fr">Français</option>
                    <option value="de">Deutsch</option>
                    <option value="it">Italiano</option>
                  </select>
                </Field>
              </div>
            </div>
          )}

          {/* Availability section */}
          {active === "availability" && (
            <div>
              <div className="px-6 py-5 border-b border-border">
                <h2 className="font-bold text-foreground">Disponibilidad deportiva</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Gestiona cuándo y cómo los clubes pueden contratarte</p>
              </div>
              <div className="px-6 py-6 space-y-4">
                <div className="flex items-center justify-between py-3 px-4 rounded-xl bg-surface-2 border border-border">
                  <div>
                    <p className="text-sm font-medium text-foreground">Estado de disponibilidad</p>
                    <p className="text-xs text-muted-foreground">Aparecerás en búsquedas de reclutadores</p>
                  </div>
                  <button
                    onClick={() => setForm((p) => ({ ...p, available: !p.available }))}
                    className={cn(
                      "relative inline-flex w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none shrink-0",
                      form.available ? "bg-lime" : "bg-surface border border-border"
                    )}
                    role="switch"
                    aria-checked={form.available}
                    aria-label="Disponibilidad"
                  >
                    <span className={cn("absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200", form.available ? "translate-x-5" : "translate-x-0")} />
                  </button>
                </div>
                <div className={cn("rounded-xl border px-4 py-3 text-sm font-medium", form.available ? "border-lime/30 bg-lime/5 text-lime" : "border-border bg-surface-2 text-muted-foreground")}>
                  {form.available ? "Disponible para fichar o prueba" : "No disponible actualmente"}
                </div>
              </div>
            </div>
          )}

          {/* Save button */}
          <div className="px-6 py-4 border-t border-border flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Los cambios se guardan en tu perfil</span>
            <button
              onClick={handleSave}
              className={cn(
                "flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold transition-all duration-200",
                saved
                  ? "bg-lime/20 text-lime border border-lime/30"
                  : "bg-lime text-lime-foreground hover:bg-lime/90 lime-glow"
              )}
            >
              {saved ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Guardado
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Guardar cambios
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-muted-foreground">{label}</label>
      {children}
    </div>
  )
}
