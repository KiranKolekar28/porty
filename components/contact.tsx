'use client'

import { Mail, Linkedin, Github, Twitter } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  const socialLinks = [
    { icon: Mail, label: 'Email', href: 'mailto:your.email@example.com' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
    { icon: Github, label: 'GitHub', href: 'https://github.com' },
    { icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
  ]

  return (
    <section className="py-20 px-6 bg-card/30 border-t border-border">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Let's Connect</h2>
          <p className="text-lg text-muted-foreground">
            Interested in collaboration or just want to chat? Reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="p-6 rounded-lg bg-background border border-border">
            <h3 className="text-xl font-semibold text-foreground mb-6">Send me a message</h3>
            
            {submitted && (
              <div className="mb-4 p-4 rounded-lg bg-green-500/20 border border-green-500/50 text-green-400 text-sm">
                Thanks for your message! I'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg bg-secondary/20 border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg bg-secondary/20 border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 rounded-lg bg-secondary/20 border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Connect on social</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, i) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={i}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-12 h-12 rounded-lg bg-secondary/20 border border-border text-foreground hover:border-primary hover:text-primary transition-all hover:shadow-lg hover:shadow-primary/20"
                      title={social.label}
                    >
                      <Icon size={20} />
                    </a>
                  )
                })}
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-4 rounded-lg bg-background border border-border">
                <h4 className="text-sm font-semibold text-primary mb-2">Email</h4>
                <a
                  href="mailto:your.email@example.com"
                  className="text-foreground hover:text-primary transition-colors break-all"
                >
                  your.email@example.com
                </a>
              </div>

              <div className="p-4 rounded-lg bg-background border border-border">
                <h4 className="text-sm font-semibold text-primary mb-2">Location</h4>
                <p className="text-foreground">San Francisco, CA</p>
              </div>

              <div className="p-4 rounded-lg bg-background border border-border">
                <h4 className="text-sm font-semibold text-primary mb-2">Availability</h4>
                <p className="text-foreground">Open to consulting and full-time opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 pt-8 border-t border-border text-center text-muted-foreground text-sm">
        <p>© 2024 DevOps Portfolio. Crafted with attention to detail.</p>
      </div>
    </section>
  )
}
