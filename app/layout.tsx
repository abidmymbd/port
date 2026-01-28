import React from "react"
import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Daryl Smith - UI/UX Designer & Creative Developer',
  description: 'Portfolio website showcasing creative design and development projects',
  viewport: 'width=device-width, initial-scale=1',
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geist.className} antialiased`} style={{ backgroundColor: '#0f0f0f', color: '#ffffff' }}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
