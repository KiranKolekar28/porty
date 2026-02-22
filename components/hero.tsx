import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden pt-20">
      {/* Gradient background accent */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full blur-3xl bg-primary/30" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 rounded-full blur-3xl bg-secondary/20" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <div className="inline-block mb-6 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/40">
          <span className="text-sm font-medium text-primary">Welcome to my portfolio</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="text-foreground">DevOps Engineer </span>
          <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            & Cloud Specialist
          </span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
          I design and deploy scalable cloud infrastructure, automate deployments, and build resilient systems for high-performance applications.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            Get in touch
            <ArrowRight size={18} />
          </a>
          <a
            href="#projects"
            className="px-8 py-3 rounded-lg border border-border text-foreground font-medium hover:bg-secondary/10 transition-colors"
          >
            View my work
          </a>
        </div>
      </div>
    </section>
  )
}
