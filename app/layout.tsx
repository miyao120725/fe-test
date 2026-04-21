import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Panel App',
  description: 'Draggable panel layout',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  )
}