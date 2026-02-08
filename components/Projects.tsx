'use client'

import { ExternalLink, Github } from 'lucide-react'
import Link from 'next/link'

interface ProjectCard {
  title: string
  description: string
  highlights: string[]
  period: string
  tags: string[]
  links:string[]
}

const projectsData: ProjectCard[] = [
  // {
  //   title: 'AI Chat Inbox',
  //   description:
  //     'Desktop-only inbox interface for managing multiple AI-assisted workflows where each chat thread operates with its own predefined system prompt.',
  //   highlights: [
  //     'Split-view layout for quick navigation',
  //     'Real-time message rendering',
  //     'Smooth switching between AI-driven conversations',
  //     'Task-specific interaction support',
  //   ],
  //   period: '05/2024 - 06/2024',
  //   tags: ['React', 'Next.js', 'UI/UX'],
  //   links:["https://chat-interface-with-ai.vercel.app/","https://github.com/anamikaraj111/chat-interface-with-ai"]
  // },
  {
    title: 'Sorting Algorithm Visualizer',
    description:
      'Interactive sorting algorithm visualizer showcasing Bubble, Quick, Merge, Insertion, and Selection Sort with clear animations.',
    highlights: [
      'Visual DSA demonstrations',
      'Clear algorithm comparisons',
      'Interactive controls',
      'Educational focus',
    ],
    period: '08/2024 - 09/2024',
    tags: ['Next.js', 'Tailwind CSS', 'Animations'],
    links:["https://sorting-visualizer-beta-steel.vercel.app/","https://github.com/anamikaraj111/Sorting-Visualizer"]
    
  },
  {
    title: 'Advanced Task Manager',
    description:
      'Responsive Kanban board application with task creation, board management, and optimized state handling.',
    highlights: [
      'Kanban board functionality',
      'Task creation and management',
      'Modal-based task input',
      'Smooth workflow management',
    ],
    period: '02/2024 - 03/2024',
    tags: ['React', 'Next.js', 'State Management'],
    links:["https://advanced-task-management-kanban.vercel.app/","https://github.com/anamikaraj111/advanced-task-management-kanban-"]
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-20" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-20" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Transforming ideas into interactive web experiences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projectsData.map((project, index) => (
              <div
                key={index}
                className="group"
              >
                <div className="relative h-full">
                  <div className="absolute -inset-1 bg-primary rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000" />
                  <div className="relative h-full glass glass-light rounded-2xl overflow-hidden flex flex-col">
                    {/* Card Header */}
                    <div className="p-8 pb-4">
                      <div className="space-y-3 mb-4">
                        <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs text-foreground/50 font-mono bg-white/5 px-3 py-1 rounded w-fit">
                          {project.period}
                        </p>
                      </div>

                      <p className="text-foreground/80 leading-relaxed text-sm">
                        {project.description}
                      </p>
                    </div>

                    {/* Highlights */}
                    <div className="px-8 pb-6 flex-grow">
                      <div className="space-y-2 mb-6">
                        {project.highlights.map((highlight, hIndex) => (
                          <div
                            key={hIndex}
                            className="flex items-start gap-2 text-xs text-foreground/70"
                          >
                            <span className="text-primary font-bold mt-0.5">→</span>
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, tIndex) => (
                          <span
                            key={tIndex}
                            className="px-3 py-1 text-xs font-semibold bg-primary/15 text-primary rounded-full border border-primary/40 group-hover:border-primary/70 transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="px-8 pb-6 pt-4 border-t border-white/10 flex gap-4">
                      <button className="flex-1 py-2.5 px-4 rounded-lg gradient-accent text-background hover:shadow-lg neon-glow font-semibold text-sm transition-all flex items-center justify-center gap-2">
                      <Link href={project.links[0]} className='flex items-center gap-2'>
                        <ExternalLink size={16} />
                        View
                        </Link>
                        </button>
                    <button className="flex-1 py-2.5 px-4 rounded-lg glass glass-hover font-semibold text-sm transition-all flex items-center justify-center gap-2 text-primary">
                         <Link href={project.links[1]} className='flex items-center gap-2'>
                        <Github size={16} />
                        Code
                        </Link>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
