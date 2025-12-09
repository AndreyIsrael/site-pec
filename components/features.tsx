import { BookOpen, Video, FileText, BarChart3 } from 'lucide-react'

const features = [
  {
    icon: BookOpen,
    title: 'Projeto Pedagógico',
    description: 'Currículo estruturado e bem definido com objetivos claros de aprendizado'
  },
  {
    icon: Video,
    title: 'Vídeo-aulas',
    description: 'Conteúdo em vídeo de alta qualidade com professores especializados'
  },
  {
    icon: FileText,
    title: 'Exercícios Práticos',
    description: 'Exercícios e desafios práticos para reforçar o conhecimento'
  },
  {
    icon: BarChart3,
    title: 'Relatórios de Progresso',
    description: 'Acompanhe seu desempenho com relatórios detalhados'
  }
]

export function Features() {
  return (
    <section id="recursos" className="py-16 px-4 md:py-24 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Recursos Completos
          </h2>
          <p className="text-foreground/70 text-lg">Tudo que você precisa para aprender segurança da informação</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="flex flex-col items-center text-center gap-4">
                <div className="p-4 rounded-lg bg-primary/10">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg text-foreground">{feature.title}</h3>
                <p className="text-foreground/70 text-sm">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
