import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { ScrollToTop } from "@/components/scroll-to-top"
import "./globals.css"

export const metadata: Metadata = {
  title: "School of Dance - Where Rhythm Meets Passion",
  description:
    "Professional dance academy offering Ballet, Hip-Hop, Salsa, Contemporary and more. Join our inspiring community of dancers.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          <ScrollToTop />
          {children}
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
