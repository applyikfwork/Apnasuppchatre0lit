import type { Metadata } from 'next'
import { Providers } from '@/components/providers'
import './globals.css'
import DynamicFavicon from '@/components/DynamicFavicon'

export const metadata: Metadata = {
  title: 'Apna Esport Support Chat',
  description: 'Real-time customer support platform for esports enthusiasts',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <DynamicFavicon />
          {children}
        </Providers>
      </body>
    </html>
  )
}
