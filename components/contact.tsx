import { Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Get in Touch</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Have questions or need assistance? We're here to help! Reach out to us anytime.
          </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <div className="flex items-center gap-3">
                <Mail className="text-primary" size={24} />
                <a href="mailto:demouserpratice@gmail.com" className="text-primary font-medium hover:underline">
                  demouserpratice@gmail.com
                </a>
              </div>
            </div>

          <div className="mt-10">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:opacity-90">
              <a href="#appointment">Book Appointment Now</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
