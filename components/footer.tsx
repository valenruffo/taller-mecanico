import Link from "next/link"
import { Wrench, Facebook, Instagram, Youtube, Phone } from "lucide-react"

const navLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Por qué elegirnos", href: "#por-que" },
  { label: "Proceso", href: "#proceso" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Contacto", href: "#contacto" },
]

const socialLinks = [
  { label: "Facebook", href: "#", Icon: Facebook },
  { label: "Instagram", href: "#", Icon: Instagram },
  { label: "YouTube", href: "#", Icon: Youtube },
]

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link href="#" className="flex items-center gap-2 mb-4">
              <div className="bg-primary rounded p-1.5">
                <Wrench className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
              </div>
              <span className="text-xl font-bold text-foreground tracking-tight">
                Auto<span className="text-primary">Master</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Tu taller mecánico de confianza desde 2004. Técnicos certificados, precios justos y garantía en todos
              los servicios.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-secondary rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Navegación</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Contacto rápido</h3>
            <div className="space-y-3">
              <a href="tel:+525512345678" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                (55) 1234-5678
              </a>
              <p className="text-sm text-muted-foreground">
                Av. Insurgentes Sur 1234,
                <br />
                Col. Del Valle, CDMX 03100
              </p>
              <p className="text-sm text-muted-foreground">
                Lun – Vie: 8:00 AM – 7:00 PM
                <br />
                Sáb: 8:00 AM – 3:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} AutoMaster. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary transition-colors">
              Aviso de privacidad
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Términos de uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
