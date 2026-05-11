import type { Metadata, Viewport } from 'next'
import { DM_Sans, Plus_Jakarta_Sans, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: '--font-dm-sans',
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'TSA Industry Benchmark Lookup | Thryv Social Ads',
  description: 'Internal tool for Thryv Business Advisors and Sales Consultants to look up industry benchmark data for Meta ads performance.',
  robots: 'noindex, nofollow',
}

export const viewport: Viewport = {
  themeColor: '#29355D',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${plusJakarta.variable} ${inter.variable} bg-[#F4F6FB]`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
