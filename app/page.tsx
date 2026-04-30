import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import Servicios from "@/components/servicios"
import PorQue from "@/components/por-que"
import Proceso from "@/components/proceso"
import Testimonios from "@/components/testimonios"
import Estadisticas from "@/components/estadisticas"
import Contacto from "@/components/contacto"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Servicios />
        <PorQue />
        <Proceso />
        <Testimonios />
        <Estadisticas />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
