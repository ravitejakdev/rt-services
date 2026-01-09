"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wrench, Hammer, ClipboardCheck, TrendingUp, RefreshCw, Settings2 } from "lucide-react"

export default function Services() {
  const services = [
    {
      title: "Installation",
      description: "Professional installation of new devices with proper setup and configuration",
      icon: Wrench,
      color: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
    },
    {
      title: "Repair",
      description: "Expert repair services using genuine spare parts with warranty",
      icon: Hammer,
      color: "bg-slate-50 dark:bg-slate-900/20 text-slate-600 dark:text-slate-400",
    },
    {
      title: "Troubleshoot & Diagnosis",
      description: "Quick diagnostic to identify and solve technical issues efficiently",
      icon: ClipboardCheck,
      color: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400",
    },
    {
      title: "Performance Upgrade",
      description: "Hardware upgrades to boost device performance and lifespan",
      icon: TrendingUp,
      color: "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400",
    },
    {
      title: "Replacement & Return",
      description: "Hassle-free device replacement and return services",
      icon: RefreshCw,
      color: "bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400",
    },
    {
      title: "Custom Solutions",
      description: "Tailored service solutions for your unique technical needs",
      icon: Settings2,
      color: "bg-gray-50 dark:bg-gray-900/20 text-gray-600 dark:text-gray-400",
    },
  ]

  return (
    <section id="services" className="py-20 md:py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Comprehensive Service Solutions
          </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From installation to diagnosis, we provide complete repair and maintenance services for electronics and vehicles
            </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <Card
                key={service.title}
                className="border border-border hover:border-primary hover:shadow-lg transition-all duration-300 hover:-translate-y-2 bg-card/50 backdrop-blur-sm animate-scale-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${service.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
