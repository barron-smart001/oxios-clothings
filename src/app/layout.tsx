import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Princes Luxury | Dress like royalty, every day',
  description:
    'Considered clothing for women. Shop online, order on WhatsApp, or try it on at the Princes Luxury boutique.',
  icons: {
    icon: '/icon.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
