import Header from "@/components/header"
import Hero from "@/components/hero"
import Services from "@/components/services"
import Devices from "@/components/devices"
import AppointmentForm from "@/components/appointment-form"
import WhyChoose from "@/components/why-choose"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <Devices />
      <AppointmentForm />
      <WhyChoose />
      <Contact />
      <Footer />
    </main>
  )
}
