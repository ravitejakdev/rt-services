"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { AlertCircle, Clock } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { SuccessNotification } from "./success-notification"

interface FormData {
  name: string
  email: string
  phone: string
  serviceType: string
  deviceType: string
  appointmentDate: string
  remarks: string
}

export default function AppointmentForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    deviceType: "",
    appointmentDate: "",
    remarks: "",
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess(false)

    const now = new Date()
    const day = String(now.getDate()).padStart(2, "0")
    const month = String(now.getMonth() + 1).padStart(2, "0")
    const year = now.getFullYear()
    const submissionDate = `${day}-${month}-${year}`

    // Format appointment date to DD-MM-YYYY for India format
    let formattedAppointmentDate = formData.appointmentDate
    if (formData.appointmentDate) {
      const [y, m, d] = formData.appointmentDate.split("-")
      formattedAppointmentDate = `${d}-${m}-${y}`
    }

    const payload = {
      dateSubmitted: submissionDate,
      ...formData,
      appointmentDate: formattedAppointmentDate,
    }

    console.log("[v0] Submitting form data:", payload)

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      const data = await response.json()
      console.log("[v0] API response:", data)

        if (response.ok) {
          setSuccess(true)
          setFormData({
            name: "",
            email: "",
            phone: "",
            serviceType: "",
            deviceType: "",
            appointmentDate: "",
            remarks: "",
          })
          setTimeout(() => setSuccess(false), 5000)
      } else {
        setError(data.error || "Failed to submit appointment. Please try again.")
      }
    } catch (err) {
      setError("An error occurred. Please ensure your internet connection is stable and try again.")
      console.error("[v0] Form submission error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="appointment"
      className="py-20 md:py-28 bg-gradient-to-b from-background via-primary/5 to-background relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Book Your Service Appointment
          </h2>
          <p className="text-lg text-muted-foreground">
            Fill in your details and our team will get back to you shortly
          </p>
        </div>

        <Card className="border-2 border-border shadow-xl hover:shadow-2xl transition-shadow duration-300 bg-card/95 backdrop-blur-sm animate-scale-in">
          <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
            <CardTitle className="text-2xl text-foreground">Service Appointment Form</CardTitle>
            <CardDescription className="flex items-center gap-2 mt-2">
              <Clock className="w-4 h-4" />
              We typically respond within 2 hours
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                  Full Name <span className="text-destructive">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground placeholder:text-muted-foreground transition-all duration-200"
                  placeholder="John Doe"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                    Email Address <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground placeholder:text-muted-foreground transition-all duration-200"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                    Mobile Number <span className="text-destructive">*</span>
                  </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground placeholder:text-muted-foreground transition-all duration-200"
                      placeholder="Enter mobile number"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="appointmentDate" className="block text-sm font-semibold text-foreground mb-2">
                      Appointment Date <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="appointmentDate"
                      type="date"
                      name="appointmentDate"
                      value={formData.appointmentDate}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label htmlFor="serviceType" className="block text-sm font-semibold text-foreground mb-2">
                      Service Type <span className="text-destructive">*</span>
                    </label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground transition-all duration-200"
                  >
                    <option value="">Select a service</option>
                    <option value="Installation">Installation</option>
                    <option value="Repair">Repair</option>
                    <option value="Troubleshoot / Diagnosis">Troubleshoot / Diagnosis</option>
                    <option value="Upgrade">Upgrade</option>
                    <option value="Replacement / Return">Replacement / Return</option>
                    <option value="Others">Others</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="deviceType" className="block text-sm font-semibold text-foreground mb-2">
                    Device Type <span className="text-destructive">*</span>
                  </label>
                  <select
                    id="deviceType"
                    name="deviceType"
                    value={formData.deviceType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground transition-all duration-200"
                  >
                    <option value="">Select a device</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Laptop">Laptop</option>
                    <option value="AC">AC</option>
                    <option value="Washing Machine">Washing Machine</option>
                    <option value="Refrigerator">Refrigerator</option>
                    <option value="Bike">Bike</option>
                    <option value="Car">Car</option>
                    <option value="Others">Others</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="remarks" className="block text-sm font-semibold text-foreground mb-2">
                  Additional Remarks <span className="text-muted-foreground">(Optional)</span>
                </label>
                <textarea
                  id="remarks"
                  name="remarks"
                  value={formData.remarks}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground placeholder:text-muted-foreground resize-none transition-all duration-200"
                  placeholder="Tell us about your service needs..."
                />
              </div>

              {/* Error Alert */}
              {error && (
                <Alert className="bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800">
                  <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                  <AlertDescription className="text-red-800 dark:text-red-300">{error}</AlertDescription>
                </Alert>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-primary/80 hover:to-primary text-primary-foreground font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 py-3"
                size="lg"
              >
                {loading ? "Submitting..." : "Book Service Appointment"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Success notification component with fixed positioning and auto-close */}
      <SuccessNotification show={success} onClose={() => setSuccess(false)} />
    </section>
  )
}
