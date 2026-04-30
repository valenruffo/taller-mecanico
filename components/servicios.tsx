"use client"

import { useEffect, useRef } from "react"
import {
  Disc,
  Settings,
  Cpu,
  Zap,
  Circle,
  Gauge,
  Wrench,
} from "lucide-react"

const services = [
  {
    icon: Disc,
    title: "Frenos",
    description:
      "Revisión, ajuste y reemplazo de pastillas, discos, tambores y líquido de frenos. Tu seguridad es prioridad.",
  },
  {
    icon: Settings,
    title: "Suspensión",
    description:
      "Diagnóstico y reparación de amortiguadores, resortes, rotulas y brazos de control para un manejo óptimo.",
  },
  {
    icon: Wrench,
    title: "Motor",
    description:
      "Reparación general de motor, juntas, correa de distribución, sistema de enfriamiento y más.",
  },
  {
    icon: Gauge,
    title: "Mantenimiento Preventivo",
    description:
      "Cambio de aceite, filtros, bujías, líquidos y revisión general para mantener tu auto en perfectas condiciones.",
  },
  {
    icon: Cpu,
    title: "Diagnóstico Computarizado",
    description:
      "Lectura de códigos de falla con escáner de última generación para una detección precisa y rápida.",
  },
  {
    icon: Zap,
    title: "Electricidad Automotriz",
    description:
      "Revisión y reparación de sistema eléctrico, batería, alternador, arranque y cableado.",
  },
  {
    icon: Circle,
    title: "Alineación y Balanceo",
    description:
      "Alineación computarizada y balanceo de ruedas para un manejo recto y mayor vida útil de tus neumáticos.",
  },
  {
    icon: Settings,
    title: "Transmisión",
    description:
      "Revisión y reparación de transmisión manual y automática, cambios de aceite y embrague.",
  },
]

export default function Servicios() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll(".reveal")
    elements?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="servicios" ref={sectionRef} className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
            Nuestros Servicios
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance mb-4">
            Todo lo que tu auto necesita,{" "}
            <span className="text-primary">en un solo lugar</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Contamos con tecnología de punta y técnicos especializados para diagnosticar y resolver cualquier problema
            de tu vehículo.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="reveal group bg-card border border-border hover:border-primary/60 rounded-lg p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div className="w-11 h-11 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
