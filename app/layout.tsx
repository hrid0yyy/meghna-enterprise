import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Anek_Bangla, Instrument_Sans } from 'next/font/google'
import './globals.css'

const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-instrument',
  display: 'swap',
})

const anek = Anek_Bangla({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-anek',
  display: 'swap',
})

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : '')

if (!siteUrl && process.env.NODE_ENV === 'production') {
  console.warn('NEXT_PUBLIC_SITE_URL is not set: link previews will point at localhost.')
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || 'http://localhost:3000'),
  title: 'Meghna Enterprise: glass and aluminium works in Dhaka',
  description:
    'Windows, doors, partitions, railings and mirrors cut and fitted in Thai aluminium and glass, from a workshop in Shahjadpur, Gulshan.',
  openGraph: {
    title: 'Meghna Enterprise: glass and aluminium works in Dhaka',
    description:
      'Windows, doors, partitions, railings and mirrors cut and fitted in Thai aluminium and glass, from a workshop in Shahjadpur, Gulshan.',
    type: 'website',
    images: [{ url: '/img/share.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meghna Enterprise: glass and aluminium works in Dhaka',
    description:
      'Windows, doors, partitions, railings and mirrors cut and fitted in Thai aluminium and glass, from a workshop in Shahjadpur, Gulshan.',
    images: ['/img/share.jpg'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f1f0ec',
}

interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      data-type="service"
      data-buttons="solid"
      data-motion
      className={`${instrument.variable} ${anek.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
