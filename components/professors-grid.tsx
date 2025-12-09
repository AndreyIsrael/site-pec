"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"

const professors = [
  {
    id: 1,
    name: "Natã Cataldi",
    fullName: "Natã Gabriel Cataldi dos Santos",
    subject: "Introdução a Segurança",
    slug: "introducao-seguranca",
    image: "/images/image (2).png",
    students: 2840,
    rating: 4.8,
    description: "Os 3 Pilares da Segurança e Criptografia Básica",
  },
  {
    id: 2,
    name: "André Barros",
    fullName: "André Luiz Coelho Barros",
    subject: "Malware",
    slug: "malware",
    image: "/images/image (1).png",
    students: 1920,
    rating: 4.9,
    description: "Conceitos técnicos e conscientização sobre malwares",
  },
  {
    id: 3,
    name: "Pablo Miguel",
    fullName: "Pablo Miguel",
    subject: "Ataques Cibernéticos",
    slug: "ataques-ciberneticos",
    image: "/images/image (3).png",
    students: 2150,
    rating: 4.7,
    description: "Engenharia Social, Phishing e Prevenção",
  },
  {
    id: 4,
    name: "Andrey Israel",
    fullName: "Andrey Israel",
    subject: "Proteção de Dados",
    slug: "protecao-dados",
    image: "/images/image (4).png",
    students: 1680,
    rating: 4.8,
    description: "Privacidade, LGPD e Criptografia Instrumental",
  },
]

export function ProfessorsGrid() {
  return (
    <section id="professores" className="py-16 px-4 md:py-24">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Nossos Professores</h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Especialistas com anos de experiência em segurança da informação
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {professors.map((professor) => (
            <Link key={professor.id} href={`/professor/${professor.slug}`}>
              <Card className="h-full overflow-hidden hover:shadow-lg transition cursor-pointer bg-card border-border">
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={professor.image || "/placeholder.svg"}
                    alt={professor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-foreground mb-1">{professor.name}</h3>
                  <p className="text-primary font-semibold text-sm mb-3">{professor.subject}</p>
                  <p className="text-foreground/70 text-sm mb-4">{professor.description}</p>

                  <div className="flex items-center justify-between text-xs text-foreground/60">
                    <span>{professor.students} alunos</span>
                    <span className="text-primary font-semibold">⭐ {professor.rating}</span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
