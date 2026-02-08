'use client'

import React from "react"

import { useState } from 'react'
import { Send } from 'lucide-react'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-20" />
      
      <div className="max-w-2xl mx-auto relative z-10">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold">
              Let's <span className="text-primary">Connect</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Have a project idea or just want to say hello? I'd love to hear from you.
            </p>
          </div>

          {/* Contact Form */}
          <div>
            <form
              onSubmit={handleSubmit}
              className="p-8 glass glass-light rounded-2xl space-y-6"
            >
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-primary outline-none transition-all focus:bg-white/10 text-foreground placeholder:text-foreground/40 backdrop-blur-sm"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-primary outline-none transition-all focus:bg-white/10 text-foreground placeholder:text-foreground/40 backdrop-blur-sm"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-primary outline-none transition-all focus:bg-white/10 text-foreground placeholder:text-foreground/40 resize-none backdrop-blur-sm"
                />
              </div>

              {submitted && (
                <div className="p-4 rounded-lg bg-gradient-to-r from-success/20 to-success/10 border border-success/50 text-success font-semibold text-sm">
                  ✓ Message sent successfully! I'll get back to you soon.
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 px-6 gradient-accent text-background rounded-lg font-semibold hover:shadow-lg neon-glow transition-all flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
