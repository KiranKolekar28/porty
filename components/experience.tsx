export default function Experience() {
  const experiences = [
    {
      title: 'Senior DevOps Engineer',
      company: 'TechCorp Solutions',
      period: '2022 - Present',
      description: 'Leading infrastructure modernization initiatives and mentoring junior engineers on DevOps best practices.',
      highlights: [
        'Architected Kubernetes-based deployment platform serving 100+ microservices',
        'Reduced deployment time from 2 hours to 15 minutes through CI/CD optimization',
        'Implemented observability stack resulting in 40% faster incident response time',
      ],
    },
    {
      title: 'DevOps Engineer',
      company: 'CloudFirst Inc',
      period: '2020 - 2022',
      description: 'Built and maintained AWS infrastructure supporting 10M+ daily active users.',
      highlights: [
        'Designed and implemented auto-scaling infrastructure on AWS',
        'Reduced cloud costs by 35% through resource optimization',
        'Established disaster recovery procedures achieving 99.99% uptime',
      ],
    },
    {
      title: 'Junior DevOps Engineer',
      company: 'StartupXYZ',
      period: '2018 - 2020',
      description: 'Managed on-premise and cloud infrastructure as the first DevOps hire.',
      highlights: [
        'Containerized monolithic application using Docker and Kubernetes',
        'Automated deployment pipeline reducing manual work by 80%',
        'Implemented monitoring solution using Prometheus and Grafana',
      ],
    },
  ]

  return (
    <section className="py-20 px-6 bg-card/30 border-y border-border">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Experience</h2>
          <p className="text-lg text-muted-foreground">
            Career journey and professional growth
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="relative pl-8 pb-8"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-primary border-4 border-background" />
              
              {/* Timeline line */}
              {i < experiences.length - 1 && (
                <div className="absolute left-1.5 top-6 w-0.5 h-24 bg-border" />
              )}

              <div>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-xl font-bold text-foreground">{exp.title}</h3>
                  <span className="text-sm text-muted-foreground">{exp.period}</span>
                </div>
                <p className="text-primary font-medium mb-3">{exp.company}</p>
                <p className="text-muted-foreground mb-4">{exp.description}</p>
                
                <ul className="space-y-2">
                  {exp.highlights.map((highlight, j) => (
                    <li key={j} className="flex gap-3 text-muted-foreground">
                      <span className="text-primary mt-1">→</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
