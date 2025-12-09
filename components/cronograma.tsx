import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock } from 'lucide-react'

interface ScheduleItem {
  week: number
  topic: string
  classes: number
  status: 'concluído' | 'em-progresso' | 'pendente'
}

interface CronogramaProps {
  schedule: ScheduleItem[]
}

export function Cronograma({ schedule }: CronogramaProps) {
  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Cronograma do Curso</h2>
        <p className="text-foreground/70">Organize seu estudo semana a semana</p>
      </div>

      {schedule.map((item) => {
        const statusColor = 
          item.status === 'concluído' 
            ? 'bg-green-600 text-white'
            : item.status === 'em-progresso'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-600 text-white'

        return (
          <Card key={item.week} className="p-6 border-border">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4 flex-1">
                <div className="p-3 bg-primary/10 rounded-lg h-fit">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-1">Semana {item.week}</h3>
                  <p className="text-foreground/70 mb-3">{item.topic}</p>
                  <div className="flex items-center gap-2 text-sm text-foreground/60">
                    <Clock className="h-4 w-4" />
                    <span>{item.classes} aulas</span>
                  </div>
                </div>
              </div>

              <Badge className={statusColor}>
                {item.status === 'concluído' 
                  ? '✓ Concluído' 
                  : item.status === 'em-progresso' 
                  ? '▶ Em Progresso' 
                  : '○ Pendente'}
              </Badge>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
