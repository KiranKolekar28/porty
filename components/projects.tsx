import { ExternalLink, Github } from 'lucide-react'

export default function Projects() {
  const projects = [
    {
      title: 'Kubernetes Migration Platform',
      description: 'Enterprise platform for migrating on-premise applications to Kubernetes clusters with automated testing and rollback capabilities.',
      tags: ['Kubernetes', 'Docker', 'Terraform', 'AWS', 'GitOps'],
      links: {
        live: '#',
        github: '#',
      },
    },
    {
      title: 'Multi-Cloud Disaster Recovery',
      description: 'Automated disaster recovery solution across AWS, Azure, and GCP with real-time replication and instant failover mechanisms.',
      tags: ['AWS', 'Azure', 'GCP', 'Terraform', 'Python'],
      links: {
        live: '#',
        github: '#',
      },
    },
    {
      title: 'CI/CD Pipeline Automation',
      description: 'Complete CI/CD infrastructure enabling 500+ deployments per week with comprehensive testing, security scanning, and compliance checks.',
      tags: ['Jenkins', 'GitLab CI', 'Docker', 'Helm', 'SonarQube'],
      links: {
        live: '#',
        github: '#',
      },
    },
    {
      title: 'Observability & Monitoring Stack',
      description: 'End-to-end monitoring solution aggregating logs, metrics, and traces from 200+ services with intelligent alerting.',
      tags: ['Prometheus', 'Grafana', 'Loki', 'Jaeger', 'Alertmanager'],
      links: {
        live: '#',
        github: '#',
      },
    },
    {
      title: 'Infrastructure as Code Framework',
      description: 'Reusable Terraform modules and Helm charts standardizing infrastructure deployment across the organization.',
      tags: ['Terraform', 'Helm', 'AWS', 'Kubernetes', 'HCL'],
      links: {
        live: '#',
        github: '#',
      },
    },
    {
      title: 'Cost Optimization Engine',
      description: 'ML-powered tool analyzing cloud spending patterns and recommending optimizations, saving $2M+ annually.',
      tags: ['Python', 'AWS', 'Machine Learning', 'Datadog', 'Cost Analysis'],
      links: {
        live: '#',
        github: '#',
      },
    },
  ]

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Featured Projects</h2>
          <p className="text-lg text-muted-foreground">
            Highlighting key infrastructure and DevOps projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group p-6 rounded-lg bg-card/50 border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
            >
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="px-2 py-1 text-xs rounded bg-secondary/30 border border-secondary/50 text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 pt-4 border-t border-border">
                <a
                  href={project.links.live}
                  className="flex items-center gap-2 text-primary text-sm hover:opacity-70 transition-opacity"
                >
                  <ExternalLink size={16} />
                  View Project
                </a>
                <a
                  href={project.links.github}
                  className="flex items-center gap-2 text-primary text-sm hover:opacity-70 transition-opacity"
                >
                  <Github size={16} />
                  Source Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
