import { Card } from '@/components/ui/card'
import { BarChart3, Users, TrendingUp, Award } from 'lucide-react'

interface StatItem {
  icon: React.ReactNode
  label: string
  value: string
  change?: string
}

const stats: StatItem[] = [
  {
    icon: <Users className="h-6 w-6" />,
    label: 'Alunos Ativos',
    value: '8,590',
    change: '+12% vs mês anterior'
  },
  {
    icon: <Award className="h-6 w-6" />,
    label: 'Certificados Emitidos',
    value: '2,340',
    change: '+8% vs mês anterior'
  },
  {
    icon: <TrendingUp className="h-6 w-6" />,
    label: 'Taxa de Conclusão',
    value: '78%',
    change: '+3% vs mês anterior'
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    label: 'Horas de Conteúdo',
    value: '1,250+',
    change: 'Adicionadas este mês'
  }
]

export function Stats() {
  return (
    <section className="py-16 px-4 md:py-24 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 border-border">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <div className="text-primary">{stat.icon}</div>
                </div>
              </div>
              <p className="text-foreground/70 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-foreground mb-2">{stat.value}</p>
              {stat.change && <p className="text-xs text-foreground/60">{stat.change}</p>}
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
