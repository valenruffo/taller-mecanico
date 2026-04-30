import Link from "next/link"
import { Phone, CalendarCheck, ChevronDown } from "lucide-react"

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Sección principal"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-car.jpg')" }}
        aria-hidden="true"
      />
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40"
        aria-hidden="true"
      />

      {/* Red accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-primary" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-6 uppercase tracking-widest">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" aria-hidden="true" />
            Taller Certificado — Más de 20 Años de Experiencia
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance mb-6">
            Tu auto en las mejores{" "}
            <span className="text-primary">manos</span>.
            <br />
            Garantizado.
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
            Diagnóstico preciso, reparación de calidad y atención personalizada. Sin sorpresas en el presupuesto.
            Porque tu tranquilidad al volante lo es todo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 py-3.5 rounded transition-colors text-base"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              Agendar Cita Gratis
            </a>
            <a
              href="tel:+525512345678"
              className="inline-flex items-center justify-center gap-2 border border-border hover:border-primary text-foreground hover:text-primary font-bold px-6 py-3.5 rounded transition-colors text-base"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              (55) 1234-5678
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-border/50">
            {[
              { value: "20+", label: "Años de exp." },
              { value: "5,000+", label: "Autos reparados" },
              { value: "98%", label: "Clientes satisfechos" },
              { value: "6 meses", label: "Garantía" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-primary">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#servicios"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
        aria-label="Desplazarse hacia abajo"
      >
        <ChevronDown className="h-6 w-6" />
      </a>
    </section>
  )
}
