'use client'

import Image from 'next/image'
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-3">
              <h1 className="text-6xl md:text-7xl font-bold text-foreground leading-tight">
                Crafting <span className="gradient-text">Digital</span> Experiences
              </h1>
              <p className="text-xl text-primary font-semibold">Frontend Developer & Performance Enthusiast</p>
            </div>

            <p className="text-lg text-foreground/75 leading-relaxed max-w-lg">
              I specializes in building fast, responsive, and accessible interfaces with React and Next.js. Passionate about performance optimization, modern web technologies, and creating pixel-perfect user experiences.
            </p>

            <p className="text-foreground/60 text-sm">
              📍 Haldia, India • 🚀 Open to Remote Opportunities
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-6">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-8 py-4 gradient-accent text-background rounded-xl font-semibold hover:shadow-lg neon-glow transition-all duration-300 hover:-translate-y-1"
              >
                Explore My Work
                <ArrowRight size={20} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 glass glass-hover rounded-xl font-semibold"
              >
                Let's Connect
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href="mailto:anamikasingh12563@gmail.com"
                className="p-4 glass glass-hover rounded-xl text-primary transition-all"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 glass glass-hover rounded-xl text-primary transition-all"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href="https://linkedin.com/in/anamika-raj"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 glass glass-hover rounded-xl text-primary transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center relative group">
            <div className="absolute -inset-1 bg-primary rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000 group-hover:duration-200" />
            <div className="relative w-72 h-96 rounded-2xl overflow-hidden glass glass-light neon-glow border-2 border-primary/30">
              <Image
                src="/profile.jpg"
                alt="Anamika Raj - Frontend Developer"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
