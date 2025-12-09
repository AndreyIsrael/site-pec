import { Lock } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg mb-4">
              <Lock className="h-5 w-5 text-primary" />
              <span>SecureLearn</span>
            </div>
            <p className="text-foreground/70 text-sm">Plataforma de ensino em Segurança da Informação</p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Plataforma</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><a href="#" className="hover:text-foreground">Cursos</a></li>
              <li><a href="#" className="hover:text-foreground">Professores</a></li>
              <li><a href="#" className="hover:text-foreground">Exercícios</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><a href="#" className="hover:text-foreground">Sobre</a></li>
              <li><a href="#" className="hover:text-foreground">Blog</a></li>
              <li><a href="#" className="hover:text-foreground">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li><a href="#" className="hover:text-foreground">Privacidade</a></li>
              <li><a href="#" className="hover:text-foreground">Termos</a></li>
              <li><a href="#" className="hover:text-foreground">Cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 text-center text-sm text-foreground/70">
          <p>&copy; 2025 SecureLearn. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
