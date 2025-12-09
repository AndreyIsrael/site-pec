import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PlayCircle, Clock } from 'lucide-react'

interface VideoLesson {
  id: number
  title: string
  duration: number
}

interface VideoLessonsProps {
  lessons: VideoLesson[]
  professorName: string
}

export function VideoLessons({ lessons, professorName }: VideoLessonsProps) {
  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Vídeo-aulas</h2>
        <p className="text-foreground/70">Assista às aulas gravadas do Professor {professorName}</p>
      </div>

      {lessons.map((lesson) => (
        <Card
          key={lesson.id}
          className="p-6 border-border hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-start gap-4">
            <div className="w-32 h-24 bg-muted rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition flex-shrink-0">
              <PlayCircle className="h-8 w-8 text-primary" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition">
                {lesson.title}
              </h3>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-foreground/50" />
                <span className="text-sm text-foreground/70">{lesson.duration} minutos</span>
              </div>
            </div>

            <Badge className="bg-primary text-primary-foreground">Assistir</Badge>
          </div>
        </Card>
      ))}
    </div>
  )
}
