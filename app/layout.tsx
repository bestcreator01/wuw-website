import type React from "react"
import type { Metadata } from "next"
import { Nunito, Fredoka } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"

// Using playful, rounded fonts for WakeUpWars theme
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

export const metadata: Metadata = {
  title: "WakeUpWars - Never Oversleep Again",
  description:
    "Turn your morning alarm into an interactive, competitive experience. Complete challenges, compete with friends, and start your day motivated.",
  generator: "v0.app",
  icons: {
    icon: "/wakeupwars-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} ${fredoka.variable} font-sans antialiased`}>
        <SiteHeader />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
