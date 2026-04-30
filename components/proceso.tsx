"use client"

import { useEffect, useRef } from "react"
import { Car, Search, FileText, Wrench, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: Car,
    step: "01",
    title: "Traes tu auto",
    description: "Llega a nuestro taller o agenda una cita por teléfono o WhatsApp. Te atendemos de lunes a sábado.",
  },
  {
    icon: Search,
    step: "02",
    title: "Diagnóstico",
    description:
      "Nuestros técnicos realizan un diagnóstico completo con escáner computarizado y revisión visual detallada.",
  },
  {
    icon: FileText,
    step: "03",
    title: "Presupuesto sin compromiso",
    description:
      "Recibes un presupuesto claro y detallado. Sin letras chicas. Aprobas antes de que comenzamos.",
  },
  {
    icon: Wrench,
    step: "04",
    title: "Reparación",
    description:
      "Ejecutamos el trabajo con refacciones de calidad. Te actualizamos en cada etapa del proceso.",
  },
  {
    icon: CheckCircle,
    step: "05",
    title: "Entrega y garantía",
    description:
      "Revisión final de calidad, prueba de manejo y entrega con garantía de 6 meses por escrito.",
  },
]

export default function Proceso() {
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
    const elements = sectionRef.current?.querySelectorAll(".reveal")
    elements?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="proceso" ref={sectionRef} className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Cómo trabajamos</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance mb-4">
            Un proceso simple y <span className="text-primary">transparente</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Sin sorpresas. Sin presiones. Solo trabajo profesional y honesto desde el primer momento.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-border"
            aria-hidden="true"
            style={{ left: "10%", right: "10%" }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={step.step}
                  className="reveal flex flex-col items-center text-center"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {/* Circle */}
                  <div className="relative mb-5">
                    <div className="w-24 h-24 rounded-full bg-card border-2 border-border flex items-center justify-center group-hover:border-primary transition-colors relative z-10">
                      <Icon className="h-8 w-8 text-primary" aria-hidden="true" />
                    </div>
                    <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                      {step.step.replace("0", "")}
                    </span>
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-14 reveal">
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-3.5 rounded transition-colors"
          >
            Comienza hoy — Agenda tu cita gratis
          </a>
        </div>
      </div>
    </section>
  )
}
