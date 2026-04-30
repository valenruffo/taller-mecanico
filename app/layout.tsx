import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'AutoMaster - Taller Mecánico Profesional',
  description:
    'Taller mecánico automotriz de confianza. Frenos, suspensión, motor, diagnóstico computarizado y más. Técnicos certificados, garantía de trabajo y precios justos.',
  keywords: 'taller mecánico, reparación de autos, mantenimiento automotriz, frenos, suspensión, motor, diagnóstico',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
