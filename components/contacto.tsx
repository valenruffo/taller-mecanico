"use client"

import { useEffect, useRef, useState } from "react"
import { Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react"

const services = [
  "Frenos",
  "Suspensión",
  "Motor",
  "Mantenimiento Preventivo",
  "Diagnóstico Computarizado",
  "Electricidad Automotriz",
  "Alineación y Balanceo",
  "Transmisión",
  "Otro",
]

export default function Contacto() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    servicio: "",
    mensaje: "",
  })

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setForm({ nombre: "", telefono: "", servicio: "", mensaje: "" })
  }

  return (
    <section id="contacto" ref={sectionRef} className="py-20 lg:py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Contáctanos</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance mb-4">
            Agenda tu cita <span className="text-primary">hoy mismo</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Sin compromiso. Cuéntanos qué le pasa a tu auto y te respondemos a la brevedad.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="reveal-left space-y-6">
            <div className="flex gap-4 items-start p-5 bg-card border border-border rounded-lg">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Teléfono / WhatsApp</h3>
                <a href="tel:+525512345678" className="text-primary hover:underline font-semibold text-lg">
                  (55) 1234-5678
                </a>
                <p className="text-sm text-muted-foreground mt-1">Respuesta inmediata por WhatsApp</p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-5 bg-card border border-border rounded-lg">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Dirección</h3>
                <p className="text-muted-foreground text-sm">
                  Av. Insurgentes Sur 1234, Col. Del Valle,
                  <br />
                  Ciudad de México, CDMX 03100
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-5 bg-card border border-border rounded-lg">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Horario de Atención</h3>
                <div className="text-sm text-muted-foreground space-y-0.5">
                  <p>Lunes – Viernes: 8:00 AM – 7:00 PM</p>
                  <p>Sábado: 8:00 AM – 3:00 PM</p>
                  <p>Domingo: Cerrado</p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-lg overflow-hidden border border-border h-48 bg-card flex items-center justify-center">
              <iframe
                title="Ubicación AutoMaster"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3764.3283406817856!2d-99.17304718509409!3d19.370194086920867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff4f9f4a7291%3A0x6a9f4b02e9b7a7b9!2sAv.%20Insurgentes%20Sur%2C%20Ciudad%20de%20M%C3%A9xico!5e0!3m2!1ses!2smx!4v1680000000000!5m2!1ses!2smx"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <div className="reveal-right">
            {sent ? (
              <div className="bg-card border border-primary/30 rounded-lg p-10 flex flex-col items-center justify-center text-center h-full gap-4">
                <CheckCircle className="h-14 w-14 text-primary" aria-hidden="true" />
                <h3 className="text-xl font-bold text-foreground">¡Mensaje enviado!</h3>
                <p className="text-muted-foreground">
                  Nos pondremos en contacto contigo muy pronto. También puedes llamarnos directamente al{" "}
                  <a href="tel:+525512345678" className="text-primary font-semibold">
                    (55) 1234-5678
                  </a>
                  .
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-2 text-sm text-muted-foreground hover:text-foreground underline"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-card border border-border rounded-lg p-6 space-y-5"
                aria-label="Formulario de contacto"
              >
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium text-foreground mb-1.5">
                    Nombre completo <span className="text-primary">*</span>
                  </label>
                  <input
                    id="nombre"
                    type="text"
                    required
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                    placeholder="Tu nombre"
                    className="w-full bg-input border border-border rounded px-4 py-2.5 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="telefono" className="block text-sm font-medium text-foreground mb-1.5">
                    Teléfono / WhatsApp <span className="text-primary">*</span>
                  </label>
                  <input
                    id="telefono"
                    type="tel"
                    required
                    value={form.telefono}
                    onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                    placeholder="(55) 1234-5678"
                    className="w-full bg-input border border-border rounded px-4 py-2.5 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="servicio" className="block text-sm font-medium text-foreground mb-1.5">
                    Servicio de interés
                  </label>
                  <select
                    id="servicio"
                    value={form.servicio}
                    onChange={(e) => setForm({ ...form, servicio: e.target.value })}
                    className="w-full bg-input border border-border rounded px-4 py-2.5 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors"
                  >
                    <option value="">Selecciona un servicio</option>
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-foreground mb-1.5">
                    Cuéntanos el problema
                  </label>
                  <textarea
                    id="mensaje"
                    rows={4}
                    value={form.mensaje}
                    onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                    placeholder="Describe brevemente lo que le pasa a tu auto..."
                    className="w-full bg-input border border-border rounded px-4 py-2.5 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 py-3 rounded transition-colors"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Enviar mensaje
                </button>

                <p className="text-xs text-muted-foreground text-center">
                  También puedes escribirnos directo por{" "}
                  <a
                    href="https://wa.me/525512345678"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline font-medium"
                  >
                    WhatsApp
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
