'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, PlayCircle, Clock, CheckCircle, Download } from 'lucide-react'

export default function ModuloPage({
  params,
}: {
  params: { slug: string; modulo: string }
}) {
  const [selectedLesson, setSelectedLesson] = useState(1)
  
  const modulos = {
    'introducao-seguranca': {
      1: { title: 'Conceitos Fundamentais', lessons: 8 },
      2: { title: 'Confidencialidade e Integridade', lessons: 7 },
      3: { title: 'Disponibilidade e Autenticação', lessons: 6 },
      4: { title: 'Políticas de Segurança', lessons: 5 },
    }
  }

  const currentModulo = modulos[params.slug as keyof typeof modulos]?.[parseInt(params.modulo) as keyof typeof modulos['introducao-seguranca']]

  if (!currentModulo) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Módulo não encontrado</h1>
          <Link href={`/professor/${params.slug}`}>
            <Button>Voltar</Button>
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
          <Link href={`/professor/${params.slug}`} className="inline-flex items-center gap-2 text-primary hover:text-primary/80">
            <ArrowLeft className="h-4 w-4" />
            Voltar para o Curso
          </Link>
        </div>
      </header>

      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Player e Conteúdo Principal */}
          <div className="lg:col-span-2">
            <div className="aspect-video bg-foreground/10 rounded-lg overflow-hidden mb-6 flex items-center justify-center">
              <div className="text-center">
                <PlayCircle className="h-16 w-16 text-primary mx-auto mb-4" />
                <p className="text-foreground/70">Aula {selectedLesson}: {currentModulo.title}</p>
                <p className="text-sm text-foreground/50 mt-2">Vídeo-aula mockada</p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Aula {selectedLesson}: {currentModulo.title}
              </h1>
              <p className="text-foreground/70 mb-6">
                Nesta aula, você aprenderá os conceitos essenciais de {currentModulo.title.toLowerCase()}
              </p>

              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-4">Conteúdo da Aula</h2>
                  <ul className="space-y-3">
                    <li className="flex gap-3 text-foreground/70">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      Introdução aos conceitos principais
                    </li>
                    <li className="flex gap-3 text-foreground/70">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      Exemplos práticos e casos de uso
                    </li>
                    <li className="flex gap-3 text-foreground/70">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      Exercícios para praticar
                    </li>
                    <li className="flex gap-3 text-foreground/70">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      Materiais de apoio para download
                    </li>
                  </ul>
                </div>

                <div className="pt-6 border-t border-border">
                  <h3 className="font-bold text-foreground mb-3">Materiais da Aula</h3>
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <Download className="h-4 w-4" />
                    Baixar Slides (PDF)
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar com Lista de Aulas */}
          <div>
            <Card className="p-6 border-border sticky top-20">
              <h2 className="font-bold text-lg text-foreground mb-4">{currentModulo.title}</h2>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {Array.from({ length: currentModulo.lessons }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedLesson(i + 1)}
                    className={`w-full text-left p-3 rounded-lg transition ${
                      selectedLesson === i + 1
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground hover:bg-muted/80'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <PlayCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <div className="text-sm">
                        <p className="font-medium">Aula {i + 1}</p>
                        <p className="text-xs opacity-70">Parte {i + 1}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
