export default function About() {
  return (
    <section className="py-20 px-6 bg-card/30 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="md:col-span-1">
            <h2 className="text-3xl font-bold mb-4 text-primary">About</h2>
            <div className="h-1 w-12 bg-gradient-to-r from-primary to-transparent rounded" />
          </div>

          <div className="md:col-span-2 space-y-6">
            <p className="text-lg text-foreground leading-relaxed">
              I'm a passionate DevOps engineer with 6+ years of experience building and maintaining cloud infrastructure. I specialize in containerization, orchestration, and continuous integration/continuous deployment (CI/CD) pipelines that enable teams to ship code faster and more reliably.
            </p>

            <p className="text-lg text-foreground leading-relaxed">
              My expertise spans across AWS, Kubernetes, Docker, and infrastructure-as-code tools like Terraform. I'm dedicated to automating operational tasks, improving system reliability, and implementing best practices in DevOps and cloud architecture.
            </p>

            <p className="text-lg text-foreground leading-relaxed">
              When I'm not optimizing infrastructure, I enjoy contributing to open-source projects, writing technical articles, and staying up-to-date with the latest developments in cloud computing and DevOps.
            </p>
          </div>
        </div>

        {/* Highlight stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Years Experience', value: '6+' },
            { label: 'Projects Deployed', value: '50+' },
            { label: 'CI/CD Pipelines', value: '30+' },
            { label: 'Uptime Achieved', value: '99.9%' },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-4 rounded-lg bg-secondary/20 border border-border text-center"
            >
              <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
