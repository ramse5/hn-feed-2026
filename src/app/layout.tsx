import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hacker News Feed',
  description: 'Latest stories from Hacker News',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
