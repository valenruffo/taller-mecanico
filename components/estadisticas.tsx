"use client"

import { useEffect, useRef, useState } from "react"

const stats = [
  { value: 20, suffix: "+", label: "Años de experiencia", description: "Desde 2004 sirviendo a nuestra comunidad" },
  { value: 5000, suffix: "+", label: "Autos reparados", description: "Vehículos de todas las marcas y modelos" },
  { value: 98, suffix: "%", label: "Clientes satisfechos", description: "Calificación basada en reseñas verificadas" },
  { value: 6, suffix: " meses", label: "Garantía", description: "En todos nuestros servicios de reparación" },
]

function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [active, target, duration])

  return count
}

function StatCard({
  stat,
  active,
  delay,
}: {
  stat: (typeof stats)[0]
  active: boolean
  delay: number
}) {
  const count = useCountUp(stat.value, 1500, active)

  return (
    <div
      className="reveal text-center p-8 bg-card border border-border rounded-lg hover:border-primary/30 transition-colors"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <p className="text-5xl font-bold text-primary mb-1">
        {count}
        <span className="text-3xl">{stat.suffix}</span>
      </p>
      <p className="font-bold text-foreground mb-1">{stat.label}</p>
      <p className="text-sm text-muted-foreground">{stat.description}</p>
    </div>
  )
}

export default function Estadisticas() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.3 }
    )

    const reveals = sectionRef.current?.querySelectorAll(".reveal")
    reveals?.forEach((el) => observer.observe(el))

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="estadisticas" ref={sectionRef} className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 reveal">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Nuestros Números</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance mb-4">
            Resultados que <span className="text-primary">hablan por sí solos</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} active={isVisible} delay={index * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}
