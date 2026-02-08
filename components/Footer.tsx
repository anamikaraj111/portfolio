'use client'

import Link from 'next/link'
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="glass border-t border-white/10 backdrop-blur-md relative">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/3 to-transparent opacity-30 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="#" className="text-2xl font-bold text-primary">
              Anamika Raj
            </Link>
            <p className="text-foreground/70 text-sm leading-relaxed">
              Frontend Developer specializing in React, Next.js, and performance optimization.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-foreground/70 hover:text-primary transition-colors hover:translate-x-1 inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Technologies</h3>
            <ul className="space-y-2 text-sm">
              {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'].map(
                (tech) => (
                  <li key={tech}>
                    <span className="text-foreground/70 px-2 py-1 rounded text-xs bg-white/5">{tech}</span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Connect</h3>
            <div className="flex gap-3">
              <a
                href="mailto:anamikasingh12563@gmail.com"
                className="p-3 glass glass-hover rounded-lg text-primary transition-all"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass glass-hover rounded-lg text-primary transition-all"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href="https://linkedin.com/in/anamika-raj"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass glass-hover rounded-lg text-primary transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/60">
            © 2025 Anamika Raj. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="py-2 px-4 gradient-accent text-background rounded-lg font-semibold hover:shadow-lg neon-glow transition-all flex items-center gap-2 text-sm"
            aria-label="Scroll to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
