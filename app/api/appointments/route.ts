import { type NextRequest, NextResponse } from "next/server"

interface AppointmentPayload {
  name: string
  email: string
  phone: string
  serviceType: string
  deviceType: string
  appointmentDate: string
  remarks: string
  dateSubmitted: string
}

export async function POST(request: NextRequest) {
  try {
    const payload: AppointmentPayload = await request.json()

    const webhookUrl = "https://rtai1.app.n8n.cloud/webhook-test/service-center-appointments"

    console.log(" Sending appointment to webhook:", webhookUrl)
    console.log(" Payload:", JSON.stringify(payload, null, 2))

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })

    console.log(" Webhook response status:", response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.error(" Webhook error:", response.status, errorText)
      return NextResponse.json(
        { error: "Failed to process appointment. Please try again." },
        { status: response.status },
      )
    }

    const responseData = await response.json().catch(() => ({}))
    console.log(" Webhook success:", responseData)

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error(" Appointment submission error:", error)
    return NextResponse.json({ error: "An error occurred while processing your appointment." }, { status: 500 })
  }
}
