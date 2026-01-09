"use client"

import { Smartphone, Laptop, Wind, Droplets, Snowflake, Bike, Car, Settings } from "lucide-react"

export default function Devices() {
  const devices = [
    { name: "Mobile", icon: Smartphone, color: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400" },
    { name: "Laptop", icon: Laptop, color: "bg-slate-50 dark:bg-slate-900/20 text-slate-600 dark:text-slate-400" },
    { name: "AC", icon: Wind, color: "bg-cyan-50 dark:bg-cyan-900/20 text-cyan-600 dark:text-cyan-400" },
    {
      name: "Washing Machine",
      icon: Droplets,
      color: "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400",
    },
    {
      name: "Refrigerator",
      icon: Snowflake,
      color: "bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400",
    },
    { name: "Bike", icon: Bike, color: "bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400" },
    { name: "Car", icon: Car, color: "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400" },
    { name: "Others", icon: Settings, color: "bg-gray-50 dark:bg-gray-900/20 text-gray-600 dark:text-gray-400" },
  ]

  return (
    <section id="devices" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
              What We Service
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expert technicians for a wide range of electronic devices, appliances, and vehicles
            </p>
          </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {devices.map((device, idx) => {
            const Icon = device.icon
            return (
              <div
                key={device.name}
                className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg hover:border-primary transition-all duration-300 hover:-translate-y-1 group cursor-pointer animate-scale-in"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform ${device.color}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-foreground font-semibold text-sm">{device.name}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
