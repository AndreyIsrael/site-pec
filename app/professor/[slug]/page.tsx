"use client"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft } from "lucide-react"
import { ProfessorContent } from "@/components/professor-content"

const professorData = {
  "introducao-seguranca": {
    name: "Natã",
    subject: "Introdução a Segurança da Informação",
  },
  malware: {
    name: "André",
    subject: "Malware",
  },
  "ataques-ciberneticos": {
    name: "Pablo",
    subject: "Ataques Cibernéticos",
  },
  "protecao-dados": {
    name: "Andrey",
    subject: "Proteção de Dados",
  },
}

export default function ProfessorPage() {
  const params = useParams()
  const slug = params.slug as string
  const professor = professorData[slug as keyof typeof professorData]

  if (!professor) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Professor não encontrado</h1>
          <Link href="/">
            <Button>Voltar para home</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-40">
        <div className="container mx-auto max-w-7xl px-4 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{professor.name}</h1>
            <p className="text-foreground/70">{professor.subject}</p>
          </div>
        </div>
      </header>

      {/* Content Tabs - 5 abas principais */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          <Tabs defaultValue="pedagogico" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="pedagogico">Projeto Pedagógico</TabsTrigger>
              <TabsTrigger value="cronograma">Cronograma</TabsTrigger>
              <TabsTrigger value="exercicios">Exercícios</TabsTrigger>
              <TabsTrigger value="videoaulas">Vídeo-aulas</TabsTrigger>
              <TabsTrigger value="relatorios">Relatórios</TabsTrigger>
            </TabsList>

            <TabsContent value="pedagogico" className="mt-8">
              <ProfessorContent.Pedagogical professorSlug={slug} professorName={professor.name} />
            </TabsContent>

            <TabsContent value="cronograma" className="mt-8">
              <ProfessorContent.Schedule professorSlug={slug} professorName={professor.name} />
            </TabsContent>

            <TabsContent value="exercicios" className="mt-8">
              <ProfessorContent.Exercises professorSlug={slug} professorName={professor.name} />
            </TabsContent>

            <TabsContent value="videoaulas" className="mt-8">
              <ProfessorContent.VideoLessons professorSlug={slug} professorName={professor.name} />
            </TabsContent>

            <TabsContent value="relatorios" className="mt-8">
              <ProfessorContent.Reports professorSlug={slug} professorName={professor.name} />
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}
