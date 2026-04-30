"use client"

import { useEffect, useRef } from "react"
import { ShieldCheck, Award, Users, DollarSign, Clock } from "lucide-react"

const differentiators = [
  {
    icon: Award,
    title: "Técnicos Certificados",
    description:
      "Nuestro equipo cuenta con certificaciones internacionales y capacitación continua en las últimas tecnologías automotrices.",
  },
  {
    icon: ShieldCheck,
    title: "Garantía de Trabajo",
    description:
      "Todos nuestros servicios incluyen garantía de 6 meses. Si algo falla, lo resolvemos sin costo adicional.",
  },
  {
    icon: DollarSign,
    title: "Precios Justos y Transparentes",
    description:
      "Presupuesto sin compromiso antes de comenzar. Sin letras chicas ni cobros sorpresa. Lo que cotizamos, es lo que pagas.",
  },
  {
    icon: Clock,
    title: "Entrega a Tiempo",
    description:
      "Respetamos los tiempos acordados. Te mantenemos informado en todo momento del estado de tu vehículo.",
  },
  {
    icon: Users,
    title: "Atención Personalizada",
    description:
      "Un técnico asignado para tu vehículo durante todo el proceso. Te explicamos cada reparación en términos simples.",
  },
]

export default function PorQue() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible")
        })
      },
      { threshold: 0.1 }
    )
    const elements = sectionRef.current?.querySelectorAll(".reveal, .reveal-left, .reveal-right")
    elements?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="por-que" ref={sectionRef} className="py-20 lg:py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <div className="reveal-left">
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
              ¿Por qué elegirnos?
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance mb-6">
              Más de dos décadas cuidando{" "}
              <span className="text-primary">tu inversión</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Desde 2004, AutoMaster ha sido el taller de confianza de miles de familias. No solo reparamos
              autos — construimos relaciones de largo plazo basadas en honestidad, calidad y respeto.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "20+", label: "Años de experiencia" },
                { value: "5,000+", label: "Autos reparados" },
                { value: "98%", label: "Satisfacción de clientes" },
                { value: "6 meses", label: "Garantía incluida" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border-l-2 border-primary pl-4"
                >
                  <p className="text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right features */}
          <div className="flex flex-col gap-5 reveal-right">
            {differentiators.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="flex gap-4 bg-card border border-border rounded-lg p-5 hover:border-primary/40 transition-colors"
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
