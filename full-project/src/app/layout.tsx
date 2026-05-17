import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Review Response Vault - Reply to Reviews Professionally',
  description: '25+ battle-tested templates to respond professionally to every type of review. Turn critics into loyal customers.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}