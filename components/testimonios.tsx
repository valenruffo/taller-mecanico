"use client"

import { useEffect, useRef } from "react"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Carlos Mendoza",
    service: "Reparación de motor",
    text: "Llevé mi Jetta con un problema de motor que otros talleres no pudieron resolver. En AutoMaster lo diagnosticaron en minutos. Trabajo de primera y el precio fue justo. Ya nunca llevo mi auto a otro lado.",
    rating: 5,
    initials: "CM",
  },
  {
    name: "Laura García",
    service: "Frenos y suspensión",
    text: "Me daban miedo los talleres por lo de siempre: que te cobran de más. Aquí fue todo lo contrario. Me explicaron todo antes de cobrarme y cumplieron al 100% con el presupuesto. Totalmente recomendado.",
    rating: 5,
    initials: "LG",
  },
  {
    name: "Roberto Sánchez",
    service: "Mantenimiento preventivo",
    text: "Llevo 3 años trayendo mis dos autos. La atención es excelente, los tiempos se respetan y la calidad del trabajo es constante. El servicio de recordatorio de mantenimiento es un detalle que me encanta.",
    rating: 5,
    initials: "RS",
  },
  {
    name: "Fernanda Torres",
    service: "Diagnóstico computarizado",
    text: "Tenía el check engine encendido desde hace semanas. En 30 minutos me dieron el diagnóstico exacto y una solución. Lo que otros talleres querían cobrar el doble, aquí fue al precio correcto.",
    rating: 5,
    initials: "FT",
  },
]

export default function Testimonios() {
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
    <section id="testimonios" ref={sectionRef} className="py-20 lg:py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Testimonios</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance mb-4">
            Lo que dicen nuestros <span className="text-primary">clientes</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            La confianza de nuestros clientes es nuestra mayor recompensa.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={t.name}
              className="reveal bg-card border border-border rounded-lg p-6 hover:border-primary/30 transition-colors relative"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              {/* Quote icon */}
              <Quote className="h-8 w-8 text-primary/20 absolute top-6 right-6" aria-hidden="true" />

              {/* Stars */}
              <div className="flex gap-1 mb-4" aria-label={`${t.rating} de 5 estrellas`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
                ))}
              </div>

              {/* Text */}
              <p className="text-muted-foreground leading-relaxed mb-5 italic">&ldquo;{t.text}&rdquo;</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold text-sm"
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.service}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
