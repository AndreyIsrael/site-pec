export function Hero() {
  return (
    <section className="relative py-20 px-4 md:py-32 bg-gradient-to-b from-primary/5 to-transparent">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-center text-center gap-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            Domine a <span className="text-primary">Segurança da Informação</span>
          </h1>
          <p className="text-lg text-foreground/70 max-w-2xl leading-relaxed">
            Aprenda com os melhores professores especialistas em segurança cibernética. Conteúdo completo, exercícios
            práticos e certificados reconhecidos.
          </p>
        </div>
      </div>
    </section>
  )
}
