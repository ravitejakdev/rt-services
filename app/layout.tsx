import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "RT Services - Professional Electronic Repair & Installation",
  description:
    "Book professional installation, repair, and diagnostic services for your electronic devices. Reliable technicians, genuine spare parts, affordable pricing.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "https://res.cloudinary.com/dqoctiqym/image/upload/v1766737574/ravi_infotech_site_icon_ode74g.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "https://res.cloudinary.com/dqoctiqym/image/upload/v1766737574/ravi_infotech_site_icon_ode74g.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "https://res.cloudinary.com/dqoctiqym/image/upload/v1766737574/ravi_infotech_site_icon_ode74g.png",
        type: "image/svg+xml",
      },
    ],
    apple: "https://res.cloudinary.com/dqoctiqym/image/upload/v1766737574/ravi_infotech_site_icon_ode74g.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          <Analytics />
          <ThemeToggle />
        </ThemeProvider>
      </body>
    </html>
  )
}
