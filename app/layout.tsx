import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "SportLink — La red social del fútbol",
  description:
    "SportLink es la plataforma profesional para futbolistas, clubes, selecciones y scouts. Conecta con el mundo del fútbol, postúlate a clubes y reinventa los fichajes.",
  keywords: ["fútbol", "futbolistas", "clubes", "fichajes", "scouts", "red social deportiva"],
  authors: [{ name: "SportLink" }],
  creator: "SportLink",
  openGraph: {
    title: "SportLink — La red social del fútbol",
    description: "Conecta con el mundo del fútbol. Fichajes, oportunidades y comunidad.",
    type: "website",
    locale: "es_ES",
  },
}

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark bg-background" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
