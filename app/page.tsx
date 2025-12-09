'use client'

import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { ProfessorsGrid } from '@/components/professors-grid'
import { Features } from '@/components/features'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ProfessorsGrid />
      <Features />
      <Footer />
    </main>
  )
}
