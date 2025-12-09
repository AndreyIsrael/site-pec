"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PlayCircle, Award, CheckCircle, Clock } from "lucide-react"

// --- INTERFACES PARA CORRIGIR OS ERROS DE TIPO ---

interface VideoLesson {
  id: number
  title: string
  duration: number
  videoUrl: string
}

interface ScheduleItem {
  week: number
  topic: string
  classes: number | string
  status: string
}

interface Exercise {
  id: number
  title: string
  difficulty: "Fácil" | "Médio" | "Difícil"
  points: number
  link?: string
}

interface PedagogicalData {
  theme: string
  targetAudience: string
  objectives: string[]
  methodology: string
  duration: string
  level: string
  // Propriedades opcionais (?) para resolver os erros
  strategy?: string
  strategies?: string[]
  structure?: string[]
  pillars?: string[]
  bnccAlignment?: string
}

interface ProfessorData {
  professorFullName: string
  videoLessons: VideoLesson[]
  schedule: ScheduleItem[]
  exercises: Exercise[]
  pedagogical: PedagogicalData
  report: {
    overallProgress: number
    completedExercises: number
    totalExercises: number
    pointsEarned: number
    nextTopics: string[]
  }
}

// --- DADOS MOCKADOS COM TIPAGEM FORTE ---

const professorMockData: Record<string, ProfessorData> = {
  "introducao-seguranca": {
    professorFullName: "Natã Gabriel Cataldi dos Santos",
    videoLessons: [
      {
        id: 1,
        title: "O que é Segurança da Informação?",
        duration: 12,
        videoUrl: "https://www.youtube.com/embed/qWpELLwxXCA",
      },
    ],
    schedule: [
      {
        week: 1,
        topic: "Pré-Aula (Assíncrono): Videoaulas e textos sobre história da criptografia",
        classes: "Assíncrono",
        status: "pendente",
      },
      {
        week: 2,
        topic: "Aula Síncrona (0-10 min): Abertura e revisão dos 3 Pilares da Segurança",
        classes: 10,
        status: "pendente",
      },
      {
        week: 3,
        topic: "Aula Síncrona (10-20 min): Atividade prática com Cifra de César",
        classes: 10,
        status: "pendente",
      },
      { week: 4, topic: "Pós-Aula: Questionário via Google Forms", classes: "Avaliação", status: "pendente" },
    ],
    exercises: [
      {
        id: 1,
        title: "Quiz: Conceitos Básicos da Segurança",
        difficulty: "Fácil",
        points: 50,
        link: "https://docs.google.com/forms/d/1bP5VE-UOqbbakt5egqcJISspG0FWcBN8tNHf2gZxFto/preview",
      },
      { id: 2, title: "Atividade Prática: Codificação com Cifra de César", difficulty: "Médio", points: 100 },
      { id: 3, title: "Estudo de Caso: Análise de Segurança em Redes Sociais", difficulty: "Médio", points: 100 },
    ],
    pedagogical: {
      theme: "Introdução à Segurança da Informação (Os 3 Pilares e Criptografia Básica)",
      targetAudience: "9º ano do Ensino Fundamental",
      objectives: [
        "Compreender os 3 Pilares da Segurança (Confidencialidade, Integridade, Disponibilidade)",
        "Entender conceitos básicos de criptografia através da Cifra de César",
        "Identificar vulnerabilidades de informação nas redes sociais",
        "Aplicar pensamento crítico em situações de segurança digital",
      ],
      methodology:
        "Sala de Aula Invertida (Flipped Classroom) - Videoaulas assíncronas seguidas de atividade prática síncrona",
      strategy:
        "Transformação de conceitos abstratos em prática lúdica usando algoritmos simples e analogias com transmissão de pacotes",
      duration: "20 minutos (síncrono) + atividades assíncronas",
      level: "Iniciante",
    },
    report: {
      overallProgress: 35,
      completedExercises: 2,
      totalExercises: 6,
      pointsEarned: 150,
      nextTopics: ["Confidencialidade e Integridade", "Disponibilidade e Autenticação"],
    },
  },
  malware: {
    professorFullName: "André Luiz Coelho Barros",
    videoLessons: [
      {
        id: 1,
        title: "Introdução a Malware - O Computador em Fuga",
        duration: 14,
        videoUrl: "https://www.youtube.com/embed/a__rOtJDNQM",
      },
    ],
    schedule: [
      {
        week: 1,
        topic: "Sensibilização: Análise de imagem lúdica (computador fugindo)",
        classes: 1,
        status: "pendente",
      },
      {
        week: 2,
        topic: "Definições Técnicas: Ataques cibernéticos e classificação de malwares",
        classes: 2,
        status: "pendente",
      },
      {
        week: 3,
        topic: "Contexto Histórico: Malwares famosos e penalidades criminais",
        classes: 1,
        status: "pendente",
      },
      { week: 4, topic: "Prevenção: Ferramentas de remoção e defesa", classes: 2, status: "pendente" },
      { week: 5, topic: "Legislação: Discussão sobre crimes cibernéticos", classes: 1, status: "pendente" },
      { week: 6, topic: "Fechamento: Criação de material visual (Infográfico)", classes: 2, status: "pendente" },
    ],
    exercises: [
      { id: 1, title: "Atividade de Percepção: Interpretação da imagem inicial", difficulty: "Fácil", points: 50 },
      { id: 2, title: "Pesquisa Dirigida: Conceitos básicos de malware", difficulty: "Médio", points: 100 },
      { id: 3, title: "Pesquisa: Casos reais de malwares famosos", difficulty: "Médio", points: 100 },
      {
        id: 4,
        title: "Investigação: Ferramentas de proteção (antivírus/antimalware)",
        difficulty: "Médio",
        points: 100,
      },
      { id: 5, title: "Pesquisa: Crimes cibernéticos e punições legais", difficulty: "Médio", points: 100 },
      { id: 6, title: "Projeto Final: Criar Infográfico sobre Malwares", difficulty: "Difícil", points: 200 },
    ],
    pedagogical: {
      theme: "Malwares e Segurança da Informação",
      targetAudience: "9º ano do Ensino Fundamental",
      objectives: [
        "Ensinar conceitos técnicos sobre vírus e invasões",
        "Promover conscientização sobre consequências éticas e legais de crimes cibernéticos",
        "Desenvolver pensamento crítico sobre riscos de segurança",
        "Aplicar conhecimento prático em criação de materiais de conscientização",
      ],
      methodology: "Metodologias Ativas - Sala de Aula Invertida e Aprendizagem por Pares (Peer Instruction)",
      strategy: "Abordagem incremental: provocação visual → conceitos técnicos → aplicação prática com projeto visual",
      structure: [
        "Sensibilização com imagem lúdica",
        "Pesquisas autônomas sobre conceitos",
        "Apresentação técnica com slides",
        "Produções visuais (cartazes, vídeos) pelos alunos",
      ],
      duration: "6 aulas",
      level: "Intermediário",
    },
    report: {
      overallProgress: 42,
      completedExercises: 2,
      totalExercises: 6,
      pointsEarned: 200,
      nextTopics: ["Análise de Malware", "Detecção e Remoção"],
    },
  },
  "ataques-ciberneticos": {
    professorFullName: "Pablo Miguel",
    videoLessons: [
      {
        id: 1,
        title: "O que é um Ataque Cibernético?",
        duration: 15,
        videoUrl: "https://www.youtube.com/embed/A9gPlUL4RSQ",
      },
    ],
    schedule: [
      {
        week: 1,
        topic: "Aula 1: Conceitos básicos e sensibilização sobre ataques cibernéticos",
        classes: 2,
        status: "pendente",
      },
      { week: 2, topic: "Aula 2: Engenharia Social - Dinâmica 'Detetives do Golpe'", classes: 2, status: "pendente" },
      { week: 3, topic: "Aula 3: Phishing - Dinâmica 'Semáforo do Clique'", classes: 2, status: "pendente" },
      {
        week: 4,
        topic: "Aula 4: Prevenção - Oficina criativa de materiais educativos",
        classes: 2,
        status: "pendente",
      },
    ],
    exercises: [
      { id: 1, title: "Questionário Diagnóstico: Conceitos de Ataques Cibernéticos", difficulty: "Fácil", points: 50 },
      { id: 2, title: "Roda de Conversa: Análise de 3 casos fictícios", difficulty: "Médio", points: 100 },
      {
        id: 3,
        title: "Dinâmica: Detetives do Golpe - Análise de mensagens suspeitas",
        difficulty: "Médio",
        points: 100,
      },
      { id: 4, title: "Jogo: Verdadeiro ou Golpe", difficulty: "Fácil", points: 75 },
      { id: 5, title: "Dinâmica: Semáforo do Clique - Classificação de mensagens", difficulty: "Médio", points: 100 },
      {
        id: 6,
        title: "Projeto: Criar cartazes ou vídeos educativos sobre segurança",
        difficulty: "Difícil",
        points: 150,
      },
    ],
    pedagogical: {
      theme: "Ataques Cibernéticos (Unidade 3: Engenharia Social e Phishing)",
      targetAudience: "9º ano do Ensino Fundamental",
      objectives: [
        "Desenvolver pensamento crítico para identificar situações de risco digital",
        "Distinguir entre golpes, roubo de dados e engenharia social",
        "Desmistificar que ataques vêm apenas de 'hackers técnicos'",
        "Adotar comportamentos preventivos contra engenharia social e phishing",
      ],
      methodology:
        "Abordagem ativa e colaborativa com estudos de caso, gamificação e aprendizagem baseada em projetos",
      strategies: [
        "Estudos de Caso: Análise de histórias fictícias de golpes",
        "Gamificação: Dinâmicas como 'Detetives do Golpe' e 'Semáforo do Clique'",
        "PBL: Criação de materiais de conscientização (cartazes, vídeos)",
      ],
      duration: "8 horas (4 aulas de 2 horas)",
      level: "Intermediário",
      bnccAlignment: "EF09CO04 (Computação)",
    },
    report: {
      overallProgress: 50,
      completedExercises: 3,
      totalExercises: 6,
      pointsEarned: 225,
      nextTopics: ["Resposta a Incidentes", "Boas Práticas de Segurança"],
    },
  },
  "protecao-dados": {
    professorFullName: "Andrey Israel",
    videoLessons: [
      {
        id: 1,
        title: "Economia de Dados: Pegadas Digitais e Riscos",
        duration: 14,
        videoUrl: "https://www.youtube.com/embed/0a4KHzQ6vuE",
      },
    ],
    schedule: [
      {
        week: 1,
        topic: "Aulas 01-03: Economia de dados, privacidade e análise de pegadas digitais",
        classes: 3,
        status: "pendente",
      },
      {
        week: 2,
        topic: "Aulas 04-06: Aplicação LGPD - Conceitos de titular/controlador",
        classes: 3,
        status: "pendente",
      },
      { week: 3, topic: "Aulas 07-09: Ferramentas de proteção - Criptografia e 2FA", classes: 3, status: "pendente" },
      { week: 4, topic: "Aulas 10-12: Auditoria de riscos com Have I Been Pwned", classes: 3, status: "pendente" },
      {
        week: 5,
        topic: "Aulas 13-15: Cidadania Digital e Guia de Sobrevivência Digital",
        classes: 3,
        status: "pendente",
      },
    ],
    exercises: [
      {
        id: 1,
        title: "Análise: Identificação de Pegadas Digitais (Ativas e Passivas)",
        difficulty: "Médio",
        points: 100,
      },
      { id: 2, title: "Questionário: Compreensão da LGPD e Direitos do Usuário", difficulty: "Médio", points: 100 },
      { id: 3, title: "Prática: Configuração de 2FA em diferentes plataformas", difficulty: "Médio", points: 100 },
      { id: 4, title: "Investigação: Auditoria com Have I Been Pwned", difficulty: "Difícil", points: 150 },
      { id: 5, title: "Análise: Verificação de permissões em aplicativos", difficulty: "Médio", points: 100 },
      { id: 6, title: "Projeto Final: Criar 'Guia de Sobrevivência Digital'", difficulty: "Difícil", points: 200 },
    ],
    pedagogical: {
      theme: "Proteção de Dados, Privacidade e Criptografia",
      targetAudience: "9º ano do Ensino Fundamental",
      objectives: [
        "Promover Letramento Digital Jurídico e Técnico",
        "Transformar aluno de usuário passivo em cidadão digital consciente",
        "Compreender o valor dos dados pessoais e riscos de exposição",
        "Conhecer direitos garantidos pela LGPD",
      ],
      methodology: "Aprender Fazendo (Learning by Doing) - Role-Playing, PBL, Gamificação",
      strategies: [
        "Role-Playing: Teatralização 'O Caminho do HTTPS'",
        "PBL: Investigação real de vazamentos com Have I Been Pwned",
        "Gamificação: Desafios de privacidade e 'Detetive de Dados'",
      ],
      pillars: [
        "Economia de Dados: Dados como 'moedas de troca'",
        "Legislação LGPD: Direitos do titular vs. controlador",
        "Segurança Técnica: Criptografia instrumental e 2FA",
        "Gestão de Riscos: Phishing e engenharia social",
        "Ética e Autoria: Propriedade intelectual e Creative Commons",
      ],
      duration: "15 horas",
      level: "Intermediário",
      bnccAlignment: "EF09CO05 e EM13CO26",
    },
    report: {
      overallProgress: 28,
      completedExercises: 2,
      totalExercises: 6,
      pointsEarned: 200,
      nextTopics: ["Legislação LGPD Aprofundada", "Criptografia Avançada"],
    },
  },
}

// --- COMPONENTES ---

export const ProfessorContent = {
  VideoLessons: ({ professorSlug, professorName }: { professorSlug: string; professorName: string }) => {
    const data = professorMockData[professorSlug as keyof typeof professorMockData]
    const videoLessons = data?.videoLessons || []

    return (
      <div className="space-y-6">
        <div className="grid gap-6">
          {videoLessons.map((lesson) => (
            <Card key={lesson.id} className="p-6 border-border hover:shadow-md transition overflow-hidden">
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <PlayCircle className="h-5 w-5 text-primary" />
                      <h3 className="text-lg font-bold text-foreground">{lesson.title}</h3>
                    </div>
                    <p className="text-sm text-foreground/60">
                      Preparado por: <span className="font-semibold text-foreground">{professorName}</span>
                    </p>
                  </div>
                </div>

                {/* YouTube Video Embed */}
                <div className="relative w-full bg-black rounded-lg aspect-video overflow-hidden">
                  <iframe
                    width="100%"
                    height="100%"
                    src={lesson.videoUrl}
                    title={lesson.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm text-foreground/70 flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {lesson.duration} minutos
                  </span>
                  <Button className="bg-primary text-primary-foreground">Assistir Aula</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    )
  },

  Schedule: ({ professorSlug, professorName }: { professorSlug: string; professorName: string }) => {
    const data = professorMockData[professorSlug as keyof typeof professorMockData]
    const schedule = data?.schedule || []

    return (
      <div className="space-y-4">
        {schedule.map((item) => (
          <Card key={item.week} className="p-6 border-border">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-foreground">Semana {item.week}</h3>
                <p className="text-foreground/70 mt-2">{item.topic}</p>
                <p className="text-sm text-foreground/60 mt-2">
                  Instrutor: <span className="font-semibold text-foreground">{professorName}</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">
                  {typeof item.classes === "number" ? item.classes : "-"}
                </p>
                <p className="text-sm text-foreground/70">
                  {typeof item.classes === "string" ? item.classes : "aulas"}
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-border">
              <Badge className={item.status === "pendente" ? "bg-gray-600" : "bg-green-600"}>
                {item.status === "pendente" ? "○ Pendente" : "✓ Concluído"}
              </Badge>
            </div>
          </Card>
        ))}
      </div>
    )
  },

  Exercises: ({ professorSlug, professorName }: { professorSlug: string; professorName: string }) => {
    const data = professorMockData[professorSlug as keyof typeof professorMockData]
    const exercises = data?.exercises || []

    return (
      <div className="space-y-4">
        {exercises.map((exercise) => (
          <Card key={exercise.id} className="p-6 border-border hover:shadow-md transition">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground mb-2">{exercise.title}</h3>
                <p className="text-sm text-foreground/60 mb-3">
                  Preparado por: <span className="font-semibold text-foreground">{professorName}</span>
                </p>
                <div className="flex gap-4">
                  <Badge
                    variant={
                      exercise.difficulty === "Fácil"
                        ? "secondary"
                        : exercise.difficulty === "Médio"
                          ? "default"
                          : "destructive"
                    }
                  >
                    {exercise.difficulty}
                  </Badge>
                  <span className="text-sm text-primary font-semibold flex items-center gap-1">
                    <Award className="h-4 w-4" />
                    {exercise.points} pontos
                  </span>
                </div>
              </div>
              <Button className="bg-primary text-primary-foreground">Iniciar</Button>
            </div>
          </Card>
        ))}
      </div>
    )
  },

  Reports: ({ professorSlug, professorName }: { professorSlug: string; professorName: string }) => {
    const data = professorMockData[professorSlug as keyof typeof professorMockData]
    const report = data?.report

    if (!report) return null

    return (
      <div className="space-y-6">
        <Card className="p-6 border-border">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-foreground mb-2">Seu Desempenho</h3>
            <p className="text-sm text-foreground/60">
              Instrutor: <span className="font-semibold text-foreground">{professorName}</span>
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-foreground/70">Progresso Geral</p>
              <p className="text-3xl font-bold text-primary mt-2">{report.overallProgress}%</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-foreground/70">Exercícios Completos</p>
              <p className="text-3xl font-bold text-foreground mt-2">
                {report.completedExercises}/{report.totalExercises}
              </p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-foreground/70">Pontos Acumulados</p>
              <p className="text-3xl font-bold text-foreground mt-2">{report.pointsEarned}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 border-border">
          <h3 className="text-lg font-bold text-foreground mb-4">Próximos Tópicos</h3>
          <div className="space-y-2">
            {report.nextTopics.map((topic, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-muted rounded">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span className="text-foreground">{topic}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    )
  },

  Pedagogical: ({ professorSlug, professorName }: { professorSlug: string; professorName: string }) => {
    const data = professorMockData[professorSlug as keyof typeof professorMockData]
    const pedagogical = data?.pedagogical
    const professorFullName = data?.professorFullName

    if (!pedagogical) return null

    // Aqui usamos optional chaining (?.), que agora funciona graças à Interface PedagogicalData
    const items = pedagogical.strategies || pedagogical.structure || pedagogical.pillars

    return (
      <div className="space-y-6">
        <Card className="p-6 border-border">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-foreground mb-2">Projeto Pedagógico</h3>
            <p className="text-sm text-foreground/60">
              Desenvolvido por:{" "}
              <span className="font-semibold text-foreground">{professorFullName || professorName}</span>
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-foreground mb-2">Tema</h4>
              <p className="text-foreground/70">{pedagogical.theme}</p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-2">Público-Alvo</h4>
              <p className="text-foreground/70">{pedagogical.targetAudience}</p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-2">Nível</h4>
              <Badge className="text-base">{pedagogical.level}</Badge>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-2">Duração</h4>
              <p className="text-foreground/70">{pedagogical.duration}</p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">Objetivos de Aprendizado</h4>
              <ul className="space-y-2">
                {pedagogical.objectives.map((objective, index) => (
                  <li key={index} className="flex gap-3 text-foreground/70">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">Metodologia</h4>
              <p className="text-foreground/70 leading-relaxed mb-3">{pedagogical.methodology}</p>
              
              {/* Renderização Condicional Corrigida */}
              {items && (
                <ul className="space-y-2">
                  {items.map((item, index) => (
                    <li key={index} className="text-sm text-foreground/70 flex gap-3">
                      <span className="text-primary">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {pedagogical.bnccAlignment && (
              <div>
                <h4 className="font-semibold text-foreground mb-2">Alinhamento BNCC</h4>
                <Badge variant="secondary">{pedagogical.bnccAlignment}</Badge>
              </div>
            )}
          </div>
        </Card>
      </div>
    )
  },
}