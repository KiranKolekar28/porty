export default function Skills() {
  const skillCategories = [
    {
      title: 'Cloud Platforms',
      skills: ['AWS', 'Azure', 'Google Cloud', 'DigitalOcean'],
    },
    {
      title: 'Containerization',
      skills: ['Docker', 'Kubernetes', 'Docker Compose', 'Container Registry'],
    },
    {
      title: 'CI/CD & Automation',
      skills: ['Jenkins', 'GitLab CI', 'GitHub Actions', 'CircleCI', 'Terraform', 'Ansible'],
    },
    {
      title: 'Monitoring & Logging',
      skills: ['Prometheus', 'Grafana', 'ELK Stack', 'Datadog', 'New Relic'],
    },
    {
      title: 'Infrastructure as Code',
      skills: ['Terraform', 'CloudFormation', 'Pulumi', 'Helm'],
    },
    {
      title: 'Version Control & Tools',
      skills: ['Git', 'GitHub', 'GitLab', 'Jira', 'Confluence'],
    },
  ]

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Skills & Technologies</h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive toolkit built through years of hands-on experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <div
              key={i}
              className="p-6 rounded-lg bg-card/50 border border-border hover:border-primary/50 transition-colors group"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                {category.title}
              </h3>
              <div className="space-y-2">
                {category.skills.map((skill, j) => (
                  <div
                    key={j}
                    className="flex items-center gap-2 text-muted-foreground group-hover:text-foreground transition-colors"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
