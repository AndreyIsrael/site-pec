"use client"

import Link from "next/link"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <span className="text-foreground">Prática de Ensino</span>
        </Link>

        <nav className="hidden md:flex gap-8">
          <Link href="/" className="text-sm font-medium text-foreground/70 hover:text-foreground transition">
            Início
          </Link>
          <Link href="#professores" className="text-sm font-medium text-foreground/70 hover:text-foreground transition">
            Professores
          </Link>
          <Link href="#recursos" className="text-sm font-medium text-foreground/70 hover:text-foreground transition">
            Recursos
          </Link>
        </nav>
      </div>
    </header>
  )
}
