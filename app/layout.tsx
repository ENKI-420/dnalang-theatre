import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'dna::}{::lang Theatre | Sovereign Quantum Computing',
  description: 'ASCII Rain Theatrical Terminal - DARPA-Grade Demonstrations for NonLocal Organism Deployment, Context-Aware Intent Deduction, and 6D CRSM Architecture',
  keywords: ['quantum computing', 'dna-lang', 'DARPA', 'autonomous systems', 'CRSM', 'intent deduction'],
  authors: [{ name: 'Devin Phillip Davis', url: 'https://dnalang.dev' }],
  openGraph: {
    title: 'dna::}{::lang Theatre',
    description: 'Sovereign Quantum Computing Platform - Studio-Quality Terminal Documentaries',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-black text-green-500 font-mono antialiased">
        {children}
      </body>
    </html>
  )
}
