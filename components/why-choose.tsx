"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Clock, Shield, DollarSign, Award, Home } from "lucide-react"

export default function WhyChoose() {
  const reasons = [
    {
      title: "Trained Technicians",
      description: "Certified and experienced technicians with expertise in handling all types of electronic devices",
      icon: Users,
      color: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
    },
    {
      title: "Fast Response Time",
      description: "Quick turnaround service to minimize your device downtime and inconvenience",
      icon: Clock,
      color: "bg-slate-50 dark:bg-slate-900/20 text-slate-600 dark:text-slate-400",
    },
    {
      title: "Genuine Spare Parts",
      description: "We use only authentic and high-quality spare parts for durability and reliability",
      icon: Shield,
      color: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400",
    },
    {
      title: "Affordable Pricing",
      description: "Transparent quotes and competitive pricing without compromising on quality",
      icon: DollarSign,
      color: "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400",
    },
    {
      title: "Customer Satisfaction",
      description: "Your satisfaction is our priority. We work until you're completely happy with our service",
      icon: Award,
      color: "bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400",
    },
    {
      title: "Door-to-Door Service",
      description: "Convenient service at your doorstep. No need to carry devices to a workshop",
      icon: Home,
      color: "bg-gray-50 dark:bg-gray-900/20 text-gray-600 dark:text-gray-400",
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-secondary/50 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Why Choose RT Services?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Exceptional service backed by integrity, professionalism, and commitment to customer satisfaction
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon
            return (
              <Card
                key={reason.title}
                className="border border-border bg-card/50 backdrop-blur-sm hover:border-primary hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-scale-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <CardHeader>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${reason.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-lg text-foreground">{reason.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
