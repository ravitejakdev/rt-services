"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2, Clock, Wrench, Shield, Award } from "lucide-react"

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full bg-gradient-to-b from-primary/5 via-background to-background py-20 md:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-left">
            <div className="inline-block mb-4 px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
              Professional Service at Your Doorstep
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
                Expert Repair & Service for Electronics & Vehicles
              </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
              Book certified technicians for installation, repair, and diagnostic services. Quick response time, genuine
              parts, and guaranteed satisfaction.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <a href="#appointment">
                  Book Appointment <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary/5 transition-all duration-200 bg-transparent"
              >
                <a href="#services">View Services</a>
              </Button>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span className="text-sm text-foreground">24/7 Appointment Booking</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span className="text-sm text-foreground">Certified & Experienced Technicians</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span className="text-sm text-foreground">Genuine Spare Parts Guaranteed</span>
              </div>
            </div>
          </div>

          <div className="animate-slide-in-right">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-accent/10 rounded-2xl blur-2xl"></div>
              <div className="relative bg-card border border-border rounded-2xl p-8 shadow-xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 text-center hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="text-xs font-semibold text-foreground">Fast Service</div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/20 rounded-xl p-4 text-center hover:bg-slate-100 dark:hover:bg-slate-900/30 transition-colors">
                    <div className="w-8 h-8 bg-slate-100 dark:bg-slate-900/40 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Wrench className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    </div>
                    <div className="text-xs font-semibold text-foreground">Expert Tech</div>
                  </div>
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-4 text-center hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-colors">
                    <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/40 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div className="text-xs font-semibold text-foreground">Genuine Parts</div>
                  </div>
                  <div className="bg-orange-50 dark:bg-orange-900/20 rounded-xl p-4 text-center hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors">
                    <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/40 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Award className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div className="text-xs font-semibold text-foreground">Guaranteed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
